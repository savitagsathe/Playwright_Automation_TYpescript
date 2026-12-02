import{test,expect} from "@playwright/test";

/*1.manually write test syntax
test("Verifytitle", async({page})=>{
//step1
//step2

})*/

test("Verifytitle", async({page})=>{
await page.goto("https://demowebshop.tricentis.com/");
await expect(page).toHaveTitle("Demo Web Shop");

})

/*execute test using terminal
path of project->execute command 
npx playwright test =>will execute all the tests
npx palywright test ./tests/mytest.spec.ts=>to run specific file provide path of that file
here it will run by deafult on 3 browser bcoz set in "playwrite.config.ts" and in parallel mode is on
by default playwright have headless mode on so itwill runtest on backend side
npx palywright test ./tests/mytest.spec.ts --headed=>to run in headed mode */


  /*To open last HTML report run:
  npx playwright show-report*/