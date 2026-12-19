const {test,expect} =require('@playwright/test')
test("@api Create Get API Request in playwright", async({request})=>{
    //create GET api request using playwright
    const getAPIResponse= await request.get("/booking/1",{})

    //validate status code 
    console.log(await getAPIResponse.json());
    expect(getAPIResponse.ok()).toBeTruthy();
    expect(getAPIResponse.status()).toBe(200)

});