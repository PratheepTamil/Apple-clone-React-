import Card from "./Card";

// ✅ Import images
import AirPods  from "./assets/airpodspro_3.jpg";
import Watch from "./assets/apple_watch_series_11.jpg";
import Ultra from "./assets/apple_watch_ultra3.jpg";
import Ipad from "./assets/ipad_air.jpg";
import Tradein from "./assets/iphone_tradein.jpg";

function CardList() {
  const cards = [
    {
      title: "AirPods Pro 3",
      dec: "The world's best in-ear",
      second: "Active Noise Cancellation.¹",
      date: "Available from 19 Sep",
      btn1: "Learn more",
      btn2: "Pre-order",
      image: AirPods,
      textColor: "#000",
    },
    {
      title: "Apple Watch Series 11",
      dec: "The ultimate watch for a healthy life.",
      date: "Available 19 Sep",
      btn1: "Learn more",
      btn2: "Pre-order",
      image: Watch,
      textColor: "#000",
    },
    {
      title: "Apple Watch Ultra 3",
      dec: "Personal beast.",
      date: "Available 19 Sep",
      btn1: "Learn more",
      btn2: "Pre-order",
      image: Ultra,
      textColor: "#020202ff",
    },
    {
      title: "iPad Air",
      dec: "Now supercharged by the M3 chip.",
      date: "Built for Apple Intelligence.",
      btn1: "Learn more",
      btn2: "Buy",
      image: Ipad,
      textColor: "#000",
    },
    {
      title: "iPhone Trade-In",
      dec: "Upgrade and save. It’s that easy.",
      btn1: "Get your estimate",
      image: Tradein,
      textColor: "#000",
    },
    {
      title: "iPhone Trade-In",
      dec: "Upgrade and save. It’s that easy.",
      btn1: "Get your estimate",
      image: Tradein,
      textColor: "#000",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "20px",
        padding: "20px",
      }}
    >
      {cards.map((card, index) => (
        <Card key={index} {...card} />
      ))}
    </div>
  );
}

export default CardList;





































// import Card from "./Card";
// import IwatcAiepods from "./assets/airpodspro_3.jpg";
// import Iwatch from "./assets/apple_watch_series_11.jpg";
// import Iwatchultra from "./assets/apple_watch_ultra3.jpg";
// import Ipad from "./assets/ipad_air.jpg";
// import Tradein from "./assets/iphone_tradein.jpg";
// function CardList() {
//   const cards = [
//     {
//       title: "AirPods Pro 3",
//       dec: "The world's best in-ear",
//       second: "Active Noise Cancellation.¹",
//       date: "Available from 19 Sep",
//       btn1: "Learn more",
//       btn2: "Pre-Order",
//       image: IwatcAiepods,
//     },
//     {
//       title: "Watch Series 11",
//       dec: "A healthy leap ahead.",
//       date: "Available 22 Sep",
//       btn1: "Learn more",
//       btn2: "Pre-Order",
//       image: Iwatch,
//     },

//     {
//       title: "Watch Series 11",
//       dec: "A healthy leap ahead.",
//       date: "Available 22 Sep",
//       btn1: "Learn more",
//       btn2: "Pre-Order",
//       image: Iwatchultra,
//     },
//     {
//       title: "Watch Series 11",
//       dec: "A healthy leap ahead.",
//       date: "Available 22 Sep",
//       btn1: "Learn more",
//       btn2: "Pre-Order",
//       image: Ipad,
//     },
//     {
//       title: "Watch Series 11",
//       dec: "A healthy leap ahead.",
//       date: "Available 22 Sep",
//       btn1: "Learn more",
//       btn2: "Pre-Order",
//       image: Tradein,
//     },
//     {
//       title: "Watch Series 11",
//       dec: "A healthy leap ahead.",
//       date: "Available 22 Sep",
//       btn1: "Learn more",
//       btn2: "Pre-Order",
//       image: Tradein,
//     },
//   ];
//   const CardList = cards.map((card, index) => (
//     <Card
//       key={index}
//       title={card.title}
//       dec={card.dec}
//       second={card.second}
//       date={card.date}
//       btn1={card.btn1}
//       btn2={card.btn2}
//       image={card.image}
//       // backgroundImage={card.backgroundImage}
//     />
//   ));
//   return <>{CardList}</>;
// }

// export default CardList;
