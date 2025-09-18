function Card({ 
  title, 
  dec, 
  second, 
  date, 
  btn1, 
  btn2, 
  image, 
  textColor = "#000", 
  imageBackground = false, 
  bgColor = "#f5f5f7" 
}) {
  return (
    <div
      className="card"
      style={{
        position: "relative",
        borderRadius: "15px",
        overflow: "hidden",
        backgroundColor: bgColor,
        textAlign: "center",
        padding: imageBackground ? "0" : "40px 20px",
      }}
    >
      {/* Background Image Mode */}
      {imageBackground && (
        <img
          src={image}
          alt={title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      )}

      {/* Content */}
      <div
        style={{
          position: imageBackground ? "absolute" : "relative",
          top: imageBackground ? "15%" : "auto",
          left: imageBackground ? "50%" : "auto",
          transform: imageBackground ? "translateX(-50%)" : "none",
          color: textColor,
          zIndex: 2,
        }}
      >
        <h2 style={{ fontSize: "28px", fontWeight: "600" }}>{title}</h2>
        <h4 style={{ marginTop: "10px" }}>{dec}</h4>
        {second && <h4>{second}</h4>}
        {date && <p style={{ marginTop: "10px" }}>{date}</p>}

        {/* Buttons */}
        <div style={{ marginTop: "15px" }}>
          {btn1 && (
            <button
              style={{
                marginRight: btn2 ? "10px" : "0",
                padding: "8px 18px",
                borderRadius: "20px",
                border: "1px solid #0071e3",
                background: "#0071e3",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              {btn1}
            </button>
          )}
          {btn2 && (
            <button
              style={{
                padding: "8px 18px",
                borderRadius: "20px",
                border: "1px solid #0071e3",
                background: "transparent",
                color: "#0071e3",
                cursor: "pointer",
              }}
            >
              {btn2}
            </button>
          )}
        </div>
      </div>

      {/* Image Below Text Mode */}
      {!imageBackground && (
        <div style={{ marginTop: "20px" }}>
          <img
            src={image}
            alt={title}
            style={{
              maxWidth: "100%",
              height: "auto",
            }}
          />
        </div>
      )}
    </div>
  );
}

export default Card;






























// function Card(props) {
//   return (
//     <>
//       <div
//         className="card"
//         style={{
//           backgroundImage: `url(${props.image})`,
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           backgroundRepeat: "no-repeat",
//           ...props.style,
//         }}
//       ></div>
//       <div className="card">
//         <div className="card-img">
//           <h2>{props.title}</h2>
//           <h4>{props.dec}</h4>
//           <h4>{props.second}</h4>
//           <p>{props.date}</p>
//           <div className="card-btn">
//             <button className="btn-main-1">{props.btn1}</button>
//             <button className="btn-main-2">{props.btn2}</button>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
// export default Card;
