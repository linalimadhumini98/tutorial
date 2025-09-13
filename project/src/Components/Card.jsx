function Card(props){
  return(
    <div>
      <div className="Card">
        <img 
        src="https://images.fineartamerica.com/images/artworkimages/mediumlarge/1/abstract-liquid-art-hassan-qureshi.jpg"
        alt="image"
        width={500}/>

        <h1>Hello {props.uni}</h1>
        <p>{props.para}</p>
        </div>
    </div>
  );
}

export default Card;