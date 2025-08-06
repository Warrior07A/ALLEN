
import logo from "./image.png";
import phone from "./call.png";
function App(){
  return (
    <>
    <div className="flex mb-3"> 
      <div className="w-30 p-4 pb-0 pr-0">
      <img id="logo" class="h-8" src={logo}></img>
    </div>
    <div className="flex  w-300 pt-4 ml-2.5  ">

        <Navcomponent className="margin:10 text-center"  title={"Courses"}/>
        <Navcomponent title={"Test-Series"}/>
        <Navcomponent title={"Classroom"}/>
        <Navcomponent title={"Results"}/>
        <Navcomponent  title={"Study Materials"}/>
        <Navcomponent  title={"Scholarships"}/>
        <Navcomponent title={"ALLEN E-Store"}/>
        <Navcomponent title={"More"}/>
        </div>
        <div className="left-10">
        <img class="flex w-15 h-10 " src={phone}></img>
        </div>
        <div>
          <button type="button" className="border-2 border-blue-800  rounded-2xl px-3  py-1 cursor-pointer mt-1 ">Login</button>
        </div>
    </div>
        
        
    <div class="bg-gradient-to-b h-10 w-10xl"></div>
   </> 
  )


}
function Navcomponent({title}){
  return(
    <div className="  ml-5 mt-0 text-center">
      {title}
    </div>
  )}


export default App





























//   <div id ="top">
//     <div id="nav">
//     <img id="logo" src={logo}></img>
//     </div>
//     <div id ="nav">
//     Courses
//   </div>
// <div id="nav">Test Series</div>
// <div id="nav">Classroom</div>
// <div id="nav">
// Results
// </div>
// <div id="nav">
// Study Materials
// </div>
// <div id="nav">
// Scholarships
// </div>
// <div id="nav">
// ALLEN E-Store
// </div>
// <div id="nav">
//   More
//   </div>

//     </div>
  
// )
// }

