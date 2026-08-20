function ProductCard(props) {
  return (
    <div className="product-card">

      <img
        src={props.image}
        alt={props.name}
      />

      <h2>{props.name}</h2>

      <p>Price: ${props.price}</p>

      <button onClick={props.onBuy}>
        Buy Now
      </button>

    </div>
  );
}

export default ProductCard;