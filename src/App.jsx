import "./App.css";
import data from "./data";

function App() {
  console.log(data);

  return (
    <>
      <div className="bg-amber-200">
        <div className="max-w-[1170px] m-auto">
          <div className="w-[1/4] bg-violet-100 rounded-lg">
            {data.map((item) => (
              <>
                <div className={"flex items-center justify-center"}>
                  <img className={"mb-10"} src={item.image} alt="" />
                  <div className="">
                    <h1>Title:{item.title}</h1>
                    <h2>Price: ${item.price}</h2>

                  </div>
                  
                </div>
                <hr className={"pb-5"}/>
              </>
              
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
