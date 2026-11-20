import {test,expect} from "@playwright/test"
test("validate create post request",async({request})=>{
    const requestbody={
        
    "firstname": "Rachana",
    "lastname": "M",
    "totalprice": 500,
    "depositpaid": true,
    "bookingdates": {
        "checkin": "2026-08-10",
        "checkout": "2026-08-15"
    },
    "additionalneeds": "Breakfast"
    }
    //send post request
  const response=await request.post("https://restful-booker.herokuapp.com/booking",{data:requestbody})
  const responsebody=await response.json()//extracted response
  console.log("body is",responsebody)

  //validate status
  expect(response.status()).toBe(200)
  expect(response.ok()).toBeTruthy()
  //validate response body attribute
  expect(responsebody).toHaveProperty("bookingid")
  expect(responsebody).toHaveProperty("booking")
   expect(responsebody).toHaveProperty("booking.additionalneeds")
   ///validate booking details
   const booking=responsebody.booking
   expect(booking).toMatchObject(
    {
       firstname: 'Rachana',
    lastname: 'M',
    totalprice: 500,
    depositpaid: true,
    }

   )
   expect(booking.bookingdates).toMatchObject(
     { checkin: '2026-08-10', checkout: '2026-08-15' }
   )
  
  


})