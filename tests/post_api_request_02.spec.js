const {test,expect} = require('@playwright/test')
const postRequest= require('../test-data/post_request_body.json')

test('@api Create POST API request using json file', async({request})=>{
    const postAPIResponse= await request.post("/booking",{
        data:postRequest,
    })
     // validate the status code
    console.log(await postAPIResponse.json());

    expect(postAPIResponse.ok()).toBeTruthy();
    expect(postAPIResponse.status()).toBe(200)

    //validate the api response json Object
    const postAPIResponseBody= await postAPIResponse.json();

    expect(postAPIResponseBody.booking).toHaveProperty(
        "firstname",
        "Jack"
    )
    expect(postAPIResponseBody.booking).toHaveProperty(
        "lastname",
        "Williams"
    )

    //validate api response nested json obj 
    expect(postAPIResponseBody.booking.bookingdates).toHaveProperty(
        "checkin",
        "2020-03-03"
    )
    expect(postAPIResponseBody.booking.bookingdates).toHaveProperty(
        "checkout",
        "2021-03-03"
  );
    })

