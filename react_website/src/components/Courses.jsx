import Card from "./Card";
import mathImg from "../assets/math.jpg";
import scienceImg from "../assets/science.jpg";
import programmingImg from "../assets/programming.jpg";

function Courses() {
  return (
    <div className="card-container">
      <Card
        image={mathImg}
        title="Learn Math"
        description="Interactive lessons for Algebra, Geometry, and more"
      />
      <Card
        image={scienceImg}
        title="Explore Science"
        description="Physics, Chemistry, and Biology simplified"
      />
      <Card
        image={programmingImg}
        title="Programming Made Easy"
        description="Hands-on tutorials for JavaScript, Python, and more"
      />
      <Card
        image={mathImg}
        title="Learn Math"
        description="Interactive lessons for Algebra, Geometry, and more"
      />
      <Card
        image={scienceImg}
        title="Explore Science"
        description="Physics, Chemistry, and Biology simplified"
      />
      <Card
        image={programmingImg}
        title="Programming Made Easy"
        description="Hands-on tutorials for JavaScript, Python, and more"
      />
    </div>
  );
}

export default Courses;
