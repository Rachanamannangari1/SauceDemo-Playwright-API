//xpath axis
import{test,expect,Locator} from "@playwright/test"
test("input actions",async({page})=>{
    test.setTimeout(50000)//test time out
    await page.goto("")
    //getattribute return the value of attribute
    //textcontent return the innertext 
    //inputvalue-return value in the textbox, whatever we provided
    //tobe() assertion method
    //expect(radiobutton).tobevisible()
    //tobeenabled
    //expect(radiobutton).ischecked().tobe(false)--return true or false
    //test.only()-excecute only particular test
    //radiobutton.check()-select the radio button
    //tobechecked()-verify checked or not
    //slice(-3)-rturn last 3 element of array
    //not.tobechecked()
    //xheckbox.uncheck()
    //autowaiting works for actions 30 secondand assertion-5second
    //{force:true}
    //test.slow()-triple the timeout
    //autoretreving assertion follow timeout
   // non--retrying assertion-pass value as parameter,use on values,dont follow any timeout
   //hard assertion and soft assertions
   //hard assertion-if there is anyassertion failed ,rest of the assertion will bw failed
   //soft assertinn-expect.soft(page)-rest of the assertion will execute
   //hooks--achieve code reusability
   //test.beforeeach-execute before every test
   //test.aftereach
   //test.berforeall-befre starting all the test
   //test.afterall
   //page.on
   //page.onece
   //test.desribe--for grouping the test
   //test.only-run only one single test
   //test.skip-it will skipthe test
   //test.fail
   //test.fixme--same like skip,if the test is not completed
   //test.slow-triple the default time
   //tagged test- @sanity,@regression,{tag:sanity} provideas a test parameter
})

