import air from "./assets/iphone-air.jpg";
function Air() {
  return (
    <>
      <div className="air">
        <h1>iPhone Air</h1>
        <h4>
          The thinnest iPhone ever. <br />
          With the power of pro inside.
        </h4>
        <p>Avaliable from 19 sep</p>
        {/* <div >
          <button className="btn btn-1">Learn more</button>
          <button className="btn btn-2">Pre-Order</button>
        </div> */}
        <div className="air-image btn-main">
          <div>
            <button className="btn btn-1">Learn more</button>
            <button className="btn btn-2">Pre-Order</button>
          </div>
        </div>
      </div>
    </>
  );
}
export default Air;
