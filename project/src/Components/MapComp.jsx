
function MapComp(){
    const data = [{
        title: "React Basics",
        para: "Learn about components, props, and state in React."
    },
    {
        title: "JavaScript ES6",
        para: "Understand arrow functions, destructuring, and template literals."
    },
    {
        title: "Frontend Development",
        para: "Combine HTML, CSS, and JavaScript to build interactive UIs."
    }
];


    return (
  <div>
    {data.map((value, i) => (
      <div className="Card" key={i}>
        <img
          src="https://images.fineartamerica.com/images/artworkimages/mediumlarge/1/abstract-liquid-art-hassan-qureshi.jpg"
          alt="image"
          width={500}
        />
        <h1>Hello {props.uni}</h1>
        <p>{props.para}</p>
      </div>
    ))}
  </div>
);


}
export default MapComp;