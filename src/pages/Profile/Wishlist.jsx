import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const WishlistContext = createContext(null);

const STORAGE_KEY = "ld_wishlist";

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const savedWishlist = localStorage.getItem(STORAGE_KEY);

      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch (error) {
      console.error("Failed to load wishlist:", error);
      return [];
    }
  });

  /* ==========================================================
     SAVE WISHLIST TO LOCAL STORAGE
  ========================================================== */

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist));
    } catch (error) {
      console.error("Failed to save wishlist:", error);
    }
  }, [wishlist]);

  /* ==========================================================
     GET PRODUCT ID
  ========================================================== */

  const getProductId = (product) => {
    return product?._id || product?.id;
  };

  /* ==========================================================
     CHECK IF PRODUCT IS IN WISHLIST
  ========================================================== */

  const isInWishlist = (productId) => {
    if (!productId) return false;

    return wishlist.some(
      (item) => getProductId(item) === productId
    );
  };

  /* ==========================================================
     ADD TO WISHLIST
  ========================================================== */

  const addToWishlist = (product) => {
    if (!product) return;

    const productId = getProductId(product);

    if (!productId) {
      console.warn(
        "Cannot add product to wishlist: product ID missing",
        product
      );

      return;
    }

    setWishlist((prev) => {
      const alreadyExists = prev.some(
        (item) => getProductId(item) === productId
      );

      if (alreadyExists) {
        return prev;
      }

      return [...prev, product];
    });
  };

  /* ==========================================================
     REMOVE FROM WISHLIST
  ========================================================== */

  const removeFromWishlist = (productId) => {
    if (!productId) return;

    setWishlist((prev) =>
      prev.filter(
        (item) => getProductId(item) !== productId
      )
    );
  };

  /* ==========================================================
     TOGGLE WISHLIST
  ========================================================== */

  const toggleWishlist = (product) => {
    if (!product) return;

    const productId = getProductId(product);

    if (!productId) {
      console.warn(
        "Cannot toggle wishlist: product ID missing",
        product
      );

      return;
    }

    setWishlist((prev) => {
      const exists = prev.some(
        (item) => getProductId(item) === productId
      );

      if (exists) {
        return prev.filter(
          (item) => getProductId(item) !== productId
        );
      }

      return [...prev, product];
    });
  };

  /* ==========================================================
     CLEAR WISHLIST
  ========================================================== */

  const clearWishlist = () => {
    setWishlist([]);
  };

  /* ==========================================================
     COUNT
  ========================================================== */

  const wishlistCount = wishlist.length;

  /* ==========================================================
     MEMOIZED CONTEXT
  ========================================================== */

  const value = useMemo(
    () => ({
      wishlist,
      wishlistCount,

      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      isInWishlist,
      clearWishlist,
    }),
    [wishlist]
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

/* ==========================================================
   HOOK
========================================================== */

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error(
      "useWishlist must be used inside WishlistProvider"
    );
  }

  return context;
}