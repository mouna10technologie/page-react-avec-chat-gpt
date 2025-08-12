import "./Body.css";

function Body() {
  return (
    <>
      <h1 className="le_h1">
        Affirme ton style avec les espadrilles et sacs Nike, où confort,
        performance et tendance se rencontrent pour t’accompagner partout, du
        sport à la ville !
      </h1>
      <div className="div_image">
        {[...Array(5)].map((_, i) => (
          <img
            key={i}
            className="img_round"
            src="https://logos-world.net/wp-content/uploads/2020/04/Nike-Emblem.jpg"
            alt="logo nike"
            width="180"
            height="180"
          />
        ))}
      </div>
    </>
  );
}

export default Body;
