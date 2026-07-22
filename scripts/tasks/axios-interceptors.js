

// create token manager

function createTokenManager() {
    // refreshPromise shared among all the requests 
    let refreshPromise = null;

    async function refreshToken() {
        // api call to get a new refresh token 

        console.log("Refreshing Token");

        return new Promise(resolve => {
            setTimeout(() => {
                console.log("New token received.");
                resolve("NEW_TOKEN");
            }, 2000);
        });

    }

    return {
        async getValidToken() {

            if (!refreshPromise) {
// checking if refreshPromise is null or not
// if it is null call refreshToken otherwise return shared promise to all requests 
                refreshPromise = refreshToken()
                    .finally(() => {
                        // after resolving shared promise make it null so that new requests can acces refresh Token
                        refreshPromise = null;
                    });

            }

            return refreshPromise;
        }
    };
}

const tokenManager = createTokenManager();
//  create axios instance

const api =axios.create()

// expired token

let accessToken="EXPIRED_TOKEN"

//  request interceptor

api.interceptors.request.use(config => {
    // call before a request reach server
// first call when token has expired
    config.headers.Authorization = `Bearer ${accessToken}`;

    console.log(
        `Request -> ${config.url}, Token = ${accessToken}`
    );

    return config;
});


// dummy server

api.defaults.adapter = async config => {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (config.headers.Authorization === "Bearer EXPIRED_TOKEN") {

                reject({
                    config,
                    response: {
                        status: 401
                    }
                });

            } else {

                resolve({
                    config,
                    status: 200,
                    data: `${config.url} success`
                });

            }

        }, 500);

    });

};


// response interceptor



// this code will run errorhandler when we get an error in response
api.interceptors.response.use(response=>response,
    // call after a response has been sent from server
    async error=>{
        // error.config contains all the details required to make the original call
        const originalRequest=error.config

        if (
            error.response.status === 401 &&
            !originalRequest._retry
        ) {
            // _retry is the new field we are adding in originalRequest object as a flag
            // we are adding this because what if after trying again we get an error so instead of 
            // requesting again and creating a loop like this , we are returning an reject error.
            originalRequest._retry=true;

            // all the failed requests are paused here awaiting new refresh token
            const newToken=await tokenManager.getValidToken()
            accessToken=newToken

              originalRequest.headers.Authorization =
                `Bearer ${newToken}`;

            console.log(`Retrying ${originalRequest.url}`);
//   this api(originalRequest) is what making an api call again
            return api(originalRequest);
        }
        return Promise.reject.error()
    }
)

// till we get new refresh token in refreshPromise all the api calls are paused in the interceptor 
// waiting for getValidToken as the return promise is in pending state and when it resolves 
// all the request gets a new refresh token and then the interceptor retries the original api call with new refresh token.

// calls
Promise.all([
    api.get("/profile"),
    api.get("/cart"),
    api.get("/offers"),
    api.get("/geo")
])
.then(responses => {
    console.log(
        responses.map(r => r.data)
    );
});


// Axios creates a separate  response interceptor for each request  