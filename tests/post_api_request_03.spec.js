const {test,expect} =require('@playwright/test')
import {faker} from "@faker-js/faker"
const {DateTime}= require("luxon")

test("@api Create POST Request using dynamic request body in playwright", async({request})=>{
    //create  test data 
    const firstName= faker.person.firstName();
    const lastName= faker.person.lastName();
    const totalPrice= faker.number.int(1000)

    const checkinDate= DateTime.now().toFormat("yyyy-MM-dd")
    const checkoutdate=  DateTime.now().plus({day:5}).toFormat("yyyy-MM-dd")


    const postAPIResponse= await request.post("/booking",{
        data:{
            firstname:firstName,
            lastname:lastName,
            totalprice:totalPrice,
            depositpaid:true,
            bookingdates:{
                checkin:checkinDate,
                checkout:checkoutdate,
            },   
            additionalneeds:"ticket collect ",
    },
  });
  // validate status code
  console.log(await postAPIResponse.json())

  expect(postAPIResponse.ok()).toBeTruthy();
  expect(postAPIResponse.status()).toBe(200)

  const postApiResponseBody =  await postAPIResponse.json();
  expect(postApiResponseBody.booking).toHaveProperty("firstname", firstName);
  expect(postApiResponseBody.booking).toHaveProperty("lastname", lastName)

  
  // validate api response nested json obj
  expect(postApiResponseBody.booking.bookingdates).toHaveProperty(
    "checkin",
    checkinDate
  )
  expect(postApiResponseBody.booking.bookingdates).toHaveProperty(
    "checkout",
    checkoutdate
  );
})
