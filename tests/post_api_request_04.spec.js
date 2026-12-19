const {test,expect} = require('@playwright/test')
import {faker} from "@faker-js/faker"
const {DateTime} =require('luxon')
var dynamicPostRequest= require("../test-data/dyamic_request_body.json")
import { stringFormat } from "../utils/common"

test("@api Create dynamic POST request using dynamic JSON File in playwright", async({request})=>{
    //create data
    const firstName= faker.person.firstName();
    const lastName= faker.person.lastName();
    const totalPrice= faker.number.int(1000)
    const checkInDate= DateTime.now().toFormat("yyyy-MM-dd")
    const checkOutDate=  DateTime.now().plus({day:5}).toFormat("yyyy-MM-dd")

    var updateRequestBody= stringFormat(
        JSON.stringify(dynamicPostRequest),
        firstName,
        lastName,
        "apple"
  );

  //create post api request usin playwright 
  const postAPIResponse= await request.post("/booking",{
    data:JSON.parse(updateRequestBody),
  });

  // validate status code
  console.log(await postAPIResponse.json());

  expect(postAPIResponse.ok()).toBeTruthy();
  expect(postAPIResponse.status()).toBe(200)

    // validate api response json obj
  const postAPIResponseBody= await postAPIResponse.json();

  expect(postAPIResponseBody.booking).toHaveProperty("firstname",firstName);
  expect(postAPIResponseBody.booking).toHaveProperty("lastname",lastName);
});
