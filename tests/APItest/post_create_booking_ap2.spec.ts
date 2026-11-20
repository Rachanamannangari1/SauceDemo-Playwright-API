import {test,expect} from "@playwright/test"
import { faker } from "@faker-js/faker"//using faker library
import{DateTime} from "luxon"//using luxon library to get date
test("post request using faker library",async({request})=>
{
    const requestbody= {

        firstname:faker.person.firstName(),
        lastname:faker.person.lastName(),
        totalprice:faker.number.int({min:100,max:1000}),
        depositpaid:faker.datatype.boolean(),
        bookingdates:{
            checkin:DateTime.now().toFormat("yyyy-MM-dd"),
        checkout:DateTime.now().plus({days:5}).toFormat("yyyy-MM-dd")
    },
    
        additionalneeds:faker.helpers.arrayElement(['Breakfast', 'Dinner', 'Lunch'])
    }
 const response=await request.post("https://restful-booker.herokuapp.com/booking",{data:requestbody})
 const responsebody=await response.json()
expect(response.ok()).toBeTruthy()
expect(response.status()).toBe(200)
expect(responsebody).toHaveProperty("bookingid")
 expect(responsebody).toHaveProperty("booking.additionalneeds")
 expect(responsebody).toHaveProperty("booking")
console.log("response body is",responsebody)
const booking=responsebody.booking
expect(booking).toMatchObject( 
    {
    firstname: requestbody.firstname,
    lastname:  requestbody.lastname,
    totalprice: requestbody.totalprice,
    additionalneeds:requestbody.additionalneeds

    }
)
let  bookigdates=responsebody.booking.bookingdates
expect(bookigdates).toMatchObject({
  checkin:requestbody.bookingdates.checkin,
  checkout:requestbody.bookingdates.checkout

})


    

})



//firstname: 'Rachana',
   /* lastname: 'M',
    totalprice: 500,
    depositpaid: true,
    bookingdates: { checkin: '2026-08-10', checkout: '2026-08-15' },
    additionalneeds: 'Breakfast'
  }
}*/
