import {test,expect} from "@playwright/test"
import requestbody from "../../testdata/requestbody.json"
[requestbody].forEach((data) => {
    

test("validate create post request",async({request})=>{
 const requestbody=data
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
       firstname: requestbody.firstname,
    lastname: requestbody.lastname,
    totalprice: requestbody.totalprice,
    depositpaid: requestbody.depositpaid,
    }

   )
   expect(booking.bookingdates).toMatchObject(
     { checkin: requestbody.bookingdates.checkin, 
        checkout: requestbody.bookingdates.checkout 
    }

   )
})
  })