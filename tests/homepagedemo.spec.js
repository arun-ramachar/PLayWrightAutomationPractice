const{test,expect} = require('@playwright/test');

//require('@playwright/test')-it is a module
//we need two  packages test and expect
//test is required to create our test
//expect reuired to validate the test 
//const{test,expect} test is to create test and expect is to validate test

test('Home page',async({page})=>{

         await page.goto("https://demoblaze.com/index.html");
      //firstly we have to write anonyomous funtion
      //inside function we have to write a page i.e fixture
       //async: it is not depend on line by line
       //executed 

       const title= page.title();

       console.log(title);

       await expect(page).toHaveTitle('STORE');
       await expect(page).toHaveURL("https://demoblaze.com/index.html");
       await page.quit();
       
})







