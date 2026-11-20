import{test,expect} from "@playwright/test"
test("testing get request using path parameter booking id",async({request})=>{
const bookingid=4719
const response=await request.get(`https://restful-booker.herokuapp.com/booking/${bookingid}`)
//path parameter bookingid added
const responsebody=await response.json()
expect((await response).status()).toBe(200)
expect((await response).ok()).toBeTruthy()
console.log("response body",responsebody)
expect(responsebody).toHaveProperty("firstname","Rachana")
expect(responsebody).toHaveProperty("lastname")

})

test("get request using query parameter",async({request})=>

{
    const firstname="Rachana"
    const lastname="M"
    const response=await request.get("https://restful-booker.herokuapp.com/booking",{
        params:
        {
         firstname,
         lastname
        }
    })
    const responsebody=await response.json()
    console.log("query response",responsebody)
    console.log("first object in the array",responsebody[0])
    expect(responsebody[0]).toHaveProperty("bookingid")
})

