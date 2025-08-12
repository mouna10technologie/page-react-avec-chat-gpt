import Footer from "./Footer";
import NavBar from "./NavBar";
import Body from "./Body";
import Conteneur from "./Conteneur";
import "./App.css";

function App() {
  const box = [
    [
      {
        image:
          "https://thumbs.dreamstime.com/z/espadrille-noire-et-blanche-de-nike-air-presto-vienne-autriche-ao-t-sur-le-fond-blanc-147867604.jpg",
        titre: "Espadrille Nike",
        description:
          "Il reste apprécié pour son confort exceptionnel, souvent décrit comme le sneaker le plus confortable pour la vie quotidienne.",
        prix: "120$",
      },
      {
        image:
          "https://www.lescahiersdalter.fr/wp-content/uploads/2018/08/espadrille-nike-noir.jpg",
        titre: "Espadrille Nike",
        description:
          "Il reste apprécié pour son confort exceptionnel, souvent décrit comme le sneaker le plus confortable pour la vie quotidienne.",
        prix: "150$",
      },
      {
        image:
          "https://media.karousell.com/media/photos/products/2022/12/22/nike_sport_shoe_1671685325_eb26c627_progressive.jpg",
        titre: "Espadrille Nike",
        description:
          "Il reste apprécié pour son confort exceptionnel, souvent décrit comme le sneaker le plus confortable pour la vie quotidienne.",
        prix: "200$",
      },
      {
        image:
          "https://i.pinimg.com/originals/b2/da/7f/b2da7f462de2ee6b760963b305808723.jpg",
        titre: "Espadrille Nike",
        description:
          "Il reste apprécié pour son confort exceptionnel, souvent décrit comme le sneaker le plus confortable pour la vie quotidienne.",
        prix: "180$",
      },
    ],
    [
      {
        image:
          "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/22ae94e7-c1ae-4be7-81dd-89df08c1ba2f/sac-de-sport-gym-club-6vKkDg.png",
        titre: "Sac Nike",
        description:
          "Le sac Nike est un accessoire à la fois pratique, stylé et résistant, idéal pour le sport, les études ou les déplacements quotidiens.",
        prix: "230$",
      },
      {
        image:
          "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/9daf9a9f-63b7-460d-9cfd-5405e58258bd/sac-a-bandouliere-heritage-drq7S1.png",
        titre: "Sac Nike",
        description:
          "Conçu avec des matériaux de qualité, il offre un bon équilibre entre confort et durabilité. Grâce à ses compartiments bien organisés, il permet de ranger facilement vêtements, chaussures, cahiers ou accessoires.",
        prix: "160$",
      },
      {
        image:
          "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/47bd1215-5e3f-489f-ac45-b6197cb2fd49/NK+ELMNTL+BKPK+-+HBR.png",
        titre: "Sac Nike",
        description:
          "Son design moderne, souvent orné du célèbre logo Swoosh, en fait un choix populaire chez les jeunes comme chez les adultes.",
        prix: "234$",
      },
      {
        image:
          "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/b818d686-5d5f-4cdd-a221-35146ec61a78/sac-de-sport-gym-club-Vw9szf.png",
        titre: "Sac Nike",
        description:
          "Que ce soit en sac à dos, en sac de sport ou en banane, le sac Nike allie fonctionnalité et style sportif.",
        prix: "210$",
      },
    ],
    [
      {
        image:
          "https://static.nike.com/a/images/t_PDP_936_v1/f_auto,q_auto:eco/43a342e5-bb00-48c7-b4b0-a0a168976779/U+NK+DF+PRO+CAP+S+FB+FUT+L.png",
        titre: "Casquette Nike",
        description:
          "Son design épuré, souvent orné du logo Swoosh emblématique, en fait un accessoire tendance et polyvalent, idéal pour le sport, les sorties ou compléter une tenue urbaine.",
        prix: "240$",
      },
      {
        image:
          "https://www.tuttosport.com.tn/41531-home_default/nike-casquette-aero-tailwind-elite.jpg",
        titre: "Casquette Nike",
        description:
          "La casquette Nike allie parfaitement style sportif et confort au quotidien. Fabriquée avec des matériaux légers et respirants, elle protège efficacement du soleil tout en assurant une bonne aération.",
        prix: "235$",
      },
      {
        image:
          "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/0b1a2976-0487-472d-960f-86fd40aaa669/casquette-structuree-avec-logo-en-metal-dri-fit-club-fv41tJ.png",
        titre: "Casquette Nike",
        description:
          "Son design épuré, souvent orné du logo Swoosh emblématique, en fait un accessoire tendance et polyvalent, idéal pour le sport, les sorties ou compléter une tenue urbaine.",
        prix: "240$",
      },
      {
        image:
          "https://cdn-img.poizonapp.com/pro-img/origin-img/20230313/3bfb408df2464d14a8f1cd8c832f8d87.png?x-oss-process=image/format,webp",
        titre: "Casquette Nike",
        description:
          "La casquette Nike allie parfaitement style sportif et confort au quotidien. Fabriquée avec des matériaux légers et respirants, elle protège efficacement du soleil tout en assurant une bonne aération.",
        prix: "235$",
      },
    ],
  ];

  return (
    <>
      <NavBar />
      <Body />
      <div>
        {box.map((container, idx) => (
          <Conteneur key={idx} container={container} />
        ))}
      </div>
      <Footer />
    </>
  );
}

export default App;
