import "./Products.css";
import { useState } from "react";
import { getProducts } from "./products.js";
function Products() {
  const [products, setProducts] = useState(null);
  return (
    <div className="products">
      <h1>Products Component</h1>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Est veniam
        perspiciatis quidem consectetur neque velit odio tempore nihil vel ex
        ipsa ullam quam deserunt, distinctio, repellendus voluptatem ratione
        dicta error molestiae illo? Dolore, dolor vero ullam, deleniti, sed quas
        temporibus quae cupiditate eveniet iure illo eligendi enim expedita
        dolorum? Corrupti saepe eum ipsum consequuntur molestias, voluptates
        commodi repudiandae mollitia maxime odio iure amet beatae cum quaerat
        magni impedit distinctio aliquid aspernatur obcaecati iste fugit quod!
        Sed placeat culpa recusandae tenetur, perferendis quasi eum officia
        ipsa. Est inventore iusto veritatis quidem, dolores nemo magni
        consequuntur ipsa rerum tempora maxime obcaecati distinctio.
      </p>
      <button
        onClick={() => {
          getProducts(setProducts);
        }}
      >
        Get Products
      </button>

      {products ? (
        <div className="products-data">
          {products &&
            products.map((product) => {
              return (
                <div className="card">
                  <img src={product.image} width={"100%"} height={230} alt="" />
                  <h3>{product.title.slice(0, 21)}</h3>
                  <p>$ {product.price}</p>
                  <p>{product.description.slice(0, 80)}</p>
                  <button>Product Details</button>
                </div>
              );
            })}
        </div>
      ) : (
        <h1 id="noProducts">No Products to Display</h1>
      )}
    </div>
  );
}

export default Products;
