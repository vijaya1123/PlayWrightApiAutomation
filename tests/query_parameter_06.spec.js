const {test,expect}= require("@playwright/test")
const postRequest= require("../test-data/post_request_body.json")
test("@api Query Parmeter in playwright api testing", async({request})=>{

   // create post api request using playwright 
   const postAPIResponse= await request.post("/booking",{
    data:postRequest,
  });

  //create GET api request using playwright
  const getAPIResponse= await request.get("/booking",{
    params:{
        firstname:"Jack",
        lastname:"Williams",
    }
  })
  // validate the status code 
  console.log(await getAPIResponse.json())
  expect(getAPIResponse.ok()).toBeTruthy();
  expect(getAPIResponse.status()).toBe(200)
});
