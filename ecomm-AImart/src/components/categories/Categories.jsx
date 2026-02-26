import React from "react";
import "./Categories.css";
import Category from "../category/Category";
function Categories() {
  return (
    <div className="categories">
      <Category
        image={
          "https://cdn.textstudio.com/output/sample/normal/9/2/0/5/all-logo-321-5029.png"
        }
        title={"ALL"}
      />

      <Category
        image={
          "https://img.freepik.com/premium-photo/futuristic-gadgets-showcase-lineup-sleek-modern-technological-devices_977107-682.jpg?w=2000"
        }
        title={"Electronics"}
      />

      <Category
        image={
          "https://media.istockphoto.com/photos/mens-clothing-and-personal-accessories-picture-id864505242?b=1&k=20&m=864505242&s=170667a&w=0&h=SnyZOUXnbqZN0y5MMSAspiNFzJjVTk0KMdjp6zUHryM="
        }
        title={"Men's"}
      />

      <Category
        image={
          "https://tse4.mm.bing.net/th/id/OIP.hUqFmLKQTOk3dl7RbGx8mgHaEO?cb=defcache2&defcache=1&rs=1&pid=ImgDetMain&o=7&rm=3"
        }
        title={"Women's"}
      />

      <Category
        image={
          "https://www.mybaba.com/wp-content/uploads/2023/03/Next-Main-600x320.jpg"
        }
        title={"Kids"}
      />

      <Category
        image={
          "https://cdn.textstudio.com/output/sample/normal/9/2/0/5/all-logo-321-5029.png"
        }
        title={"Furniture"}
      />

      <Category
        image={
          "https://img.freepik.com/premium-photo/futuristic-gadgets-showcase-lineup-sleek-modern-technological-devices_977107-682.jpg?w=2000"
        }
        title={"Cosmetics"}
      />
    </div>
  );
}

export default Categories;
