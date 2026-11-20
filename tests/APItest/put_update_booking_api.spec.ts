import{test,expect} from "@playwright/test"

test("put request using token",async({request})=>
{
    const response=await request.post("https://restful-booker.herokuapp.com/auth",
        {
            data:{
                username:"admin",
                password:"password123"
            }
        }
    )
   const responsebody=await response.json()
   const token=responsebody.token
   console.log("token is",token)
   const requestbody=
   {
    
    "firstname": "Rachana",
    "lastname": "Updated",
    "totalprice": 600,
    "depositpaid": true,
    "bookingdates": {
        "checkin": "2026-08-10",
        "checkout": "2026-08-18"
    },
    "additionalneeds": "Lunch"
}
   
   const bookingid="605"
   const putresponse=await request.put(`https://restful-booker.herokuapp.com/booking/${bookingid}`,
    {
    
        headers:{
            cookie:`token=${token}`
              },
              data:requestbody

    })

  const putresponsebody=await putresponse.json()
  console.log("responsebody",putresponsebody)
  expect(putresponse.status()).toBe(200)
  expect(putresponse.ok()).toBeTruthy()
  expect(putresponsebody).toHaveProperty("lastname",'Updated')
  const patchbody={
    lastname:"man"
  }

  const patchresponse=await request.patch(`https://restful-booker.herokuapp.com/booking/${bookingid}`,

   { headers:
    {
        Cookie:`token=${token}`
    }
,data:patchbody
   }
  )
 let patchresponsebody=await patchresponse.json()
 expect(patchresponsebody).toHaveProperty("lastname","man")

})