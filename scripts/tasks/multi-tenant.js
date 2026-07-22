function initailizeEnvironment(country){
  // accept country argument and provide country specific data
    const countryData={
  "IN": {
    "currency": "INR",
    "currencySymbol": "₹",
    "language": ["en", "hi"],
    "distanceUnit": "km",
    "paymentMethods": ["UPI", "Card", "COD"],
    "popularCuisines": ["North Indian", "Biryani", "South Indian"]
  },
  "US": {
    "currency": "USD",
    "currencySymbol": "$",
    "language": ["en"],
    "distanceUnit": "mile",
    "paymentMethods": ["Card", "PayPal"],
    "popularCuisines": ["Burger", "Mexican", "Italian"]
  },
  "AE": {
    "currency": "AED",
    "currencySymbol": "د.إ",
    "language": ["ar", "en"],
    "distanceUnit": "km",
    "paymentMethods": ["Card", "Apple Pay"],
    "popularCuisines": ["Arabic", "Lebanese", "Indian"]
  }
}
const currentCountry=countryData[country]
if(!currentCountry){
    throw new Error("Unsupported country")
}
return  function VerticalEnvironment(vertical){

  // accepts vertical argument and provide vertical specific data
    const verticalData = {
  DELIVERY: {
    displayName: "Food Delivery",

    modules: {
      restaurantListing: true,
      search: true,
      cart: true,
      checkout: true,
      liveTracking: true,
      scheduledOrders: true,
      coupons: true,
      ratingsAndReviews: true,
      customerSupport: true
    },

    features: {
      codEnabled: true,
      maxCartValue: 10000,
      feeModel: "distance-based"
    }
  },

  DINE_IN: {
    displayName: "Dining",

    modules: {
      restaurantListing: {restaurantListing:true},
      search: true,
      menu: true,
      tableBooking: true,
      waitingList: true,
      payBill: true,
      reviews: true,
      menuPhotos: true,
      customerSupport: true
    },

    features: {
      splitBill: true,
      averageDiningTime: 90
    }
  },

  TAKEAWAY: {
    displayName: "Takeaway",

    modules: {
      restaurantListing: true,
      search: true,
      menu: true,
      cart: true,
      checkout: true,
      pickupTimeSelection: true,
      notifications: true
    },

    features: {
      preOrderEnabled: true
    }
  },

  NIGHTLIFE: {
    displayName: "Nightlife",

    modules: {
      search: true,
      eventListing: true,
      tableBooking:{tableBooking:true},
      guestList: true,
      coverCharge: true,
      eventBooking: true,
      reviews: true
    },

    features: {
      ageRestriction: 21
    }
  },

  GROCERY: {
    displayName: "Blinkit",

    modules: {
      search: true,
      productListing: true,
      cart: true,
      checkout: true,
      inventorySync: true,
      slotBooking: true,
      repeatOrders: true
    },

    features: {
      expressDelivery: true,
      substitutionAllowed: true
    }
  }
};
const currentVertical=verticalData[vertical]
if(!currentVertical){
    throw new Error("Unsupported vertical")
}
// creates a in memory cache (RAM) to store fetched data.
const cache=new Map()
    return function getModuleConfig(moduleName){
      // accepts moduleName and return the data to render on UI
        const module=currentVertical.modules[moduleName]
        if(!module){
            console.log("No module present with this name.")
        }
        if(cache.has(moduleName)){
          // firstly check on cache , if found the return the cached data
            console.log("getting data from cache")
            return cache.get(moduleName)
        }


        // if not found in cache get data and return it
        const data={
            country:country,
            vertical:vertical,
            currencySymbol:currentCountry.currencySymbol,
            paymentMethods:currentCountry.paymentMethods,
            popularCuisines:currentCountry.popularCuisines,
            displayName:currentVertical.displayName,
            ...module

        }
        // store data in cache and future use.
        cache.set(moduleName,data)
        return data;
    }
    
}}


const getModuleConfig=initailizeEnvironment("IN")("DINE_IN")
const getModuleConfig2=initailizeEnvironment("IN")("NIGHTLIFE")

console.log(getModuleConfig("restaurantListing"))
console.log(getModuleConfig("restaurantListing"))
console.log(getModuleConfig2("tableBooking"))
console.log(getModuleConfig2("tableBooking"))
console.log(getModuleConfig2("tableBooking"))


// in this we are using the concept of currying - deviding a single function with multiple params into multiple functions
// each taking a single argument .

// needed when we get each parameter at differnt times and different places and as we are getting params we can execute partial function
// till we get all params to execute it fully.