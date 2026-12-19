const {test,expect} = require('@playwright/test')
test("@api Create POST api request using static request body in playwright", async({
    request,
})=>{
    //create post api request using playwright
    const postAPIResponse= await request.post("/booking",{
    data:{
    "firstname":"Jack",
    "lastname":"Williams",
    "totalprice":2000,
    "depositpaid":true,
    "bookingdates":{
        "checkin":"2020-03-03",
        "checkout":"2021-03-03"
    },
    "addtionalneeds":"ticket collect"
        }
  });
  //validate status code
  console.log(await postAPIResponse.json());
  expect(postAPIResponse.ok()).toBeTruthy();
  expect(postAPIResponse.status()).toBe(200)

  //validate api response json obj 
  const postAPIResponseBody= await postAPIResponse.json();
  
  expect(postAPIResponseBody.booking).toHaveProperty(
    "firstname",
    "Jack"
  );
  expect(postAPIResponseBody.booking).toHaveProperty(
    "lastname",
    "Williams"
  );
  //validate api response nested json obj
  expect(postAPIResponseBody.booking.bookingdates).toHaveProperty(
    "checkin",
    "2020-03-03"
  );
  expect(postAPIResponseBody.booking.bookingdates).toHaveProperty(
    "checkout",
    "2021-03-03"
  )
});
