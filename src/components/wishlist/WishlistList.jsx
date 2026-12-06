
import WishlistItem from "./WishlistItem";

const WishlistList = ({
  wishlist,
  onAddToCart,
  onRemove,
  actionLoadingId,
  clearing,
  formatEgp,
}) => {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {wishlist.map((item) => {
        const product = item.product || item;
        const productId = product._id || product.id;

        return (
          <WishlistItem
            key={productId}
            item={item}
            onAddToCart={onAddToCart}
            onRemove={onRemove}
            actionLoadingId={actionLoadingId}
            clearing={clearing}
            formatEgp={formatEgp}
          />
        );
      })}
    </div>
  );
};

export default WishlistList;
