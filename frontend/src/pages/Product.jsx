import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import RelatedProduct from "../components/RelatedProduct";
import ReactImageMagnify from "react-image-magnify";

const Product = () => {
    const { productId } = useParams();
    const { products, currency,addToCart} = useContext(ShopContext);
    const [productData, setProductData] = useState(false);
    const [image, setImage] = useState("");
    const [size, setSize] = useState("");

    const fetchProductData = () => {
        products.map((item) => {
            if (item._id === productId) {
                setProductData(item);
                setImage(item.image[0]);
                return null;
            }
        });
    };

    useEffect(() => {
        fetchProductData();
    }, [productId]);

    return productData ? (
        <div className="border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100">
            {/*-----------Product Data-----------*/}
            <div className="flex gap-12 flex-col sm:flex-row">
                {/*---------Product Image---------*/}
                <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
                    {/* Small images */}
                    <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18%] w-full">
                        {productData.image.map((item, index) => (
                            <img
                                onClick={() => setImage(item)}
                                src={item}
                                key={index}
                                className="w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer border rounded-lg hover:opacity-80"
                                alt=""
                            />
                        ))}
                    </div>
                    
                     {/* Main Image with ReactImageMagnify */}
                    <div className="w-full sm:w-[80%]">
                        <ReactImageMagnify
                            {...{
                                smallImage: {
                                    alt: productData.name,
                                    isFluidWidth: true,
                                    src: image,
                                },
                                largeImage: {
                                    src: image,
                                    width: 1200,
                                    height: 1200,
                                },
                                enlargedImageContainerDimensions: {
                                    width: '200%',
                                    height: '100%'
                                },
                                enlargedImagePosition: 'beside',
                                isHintEnabled: true,
                                shouldUsePositiveSpaceLens: true,
                            }}
                        />
                    </div>
                </div>
                

                {/*---------Product Info---------- */}
                <div className="flex-1">
                    <h1 className="font-semibold text-2xl mt-2">{productData.name}</h1>
                    <div className="flex items-center gap-1 mt-2">
                        <img className="w-4" src={assets.star_icon} alt="" />
                        <img className="w-4" src={assets.star_icon} alt="" />
                        <img className="w-4" src={assets.star_icon} alt="" />
                        <img className="w-4" src={assets.star_icon} alt="" />
                        <img className="w-4" src={assets.star_dull_icon} alt="" />
                        <p className="pl-2 text-sm text-gray-600">(122)</p>
                    </div>
                    <p className="mt-5 text-3xl font-semibold text-gray-800">
                        {currency}
                        {productData.price}
                    </p>
                    <p className="mt-5 text-gray-500 md:w-4/5 leading-relaxed">
                        {productData.description}
                    </p>

                    {/* Size Selection */}
                    <div className="flex flex-col gap-4 my-8">
                        <p className="font-medium">Select Size</p>
                        <div className="flex gap-2">
                            {productData.sizes.map((item, index) => (
                                <button
                                    onClick={() => setSize(item)}
                                    className={`border py-2 px-4 rounded-md transition ${item === size
                                            ? "border-orange-500 bg-orange-100"
                                            : "bg-gray-100 hover:bg-gray-200"
                                        }`}
                                    key={index}>{item}</button>
                            ))}
                        </div>
                    </div>

                    <button onClick={()=>addToCart(productData._id,size)} className="bg-black text-white px-8 py-3 text-sm rounded-md shadow-md hover:bg-gray-800 active:bg-gray-700">
                        ADD TO CART
                    </button>

                    <hr className="mt-8 sm:w-4/5" />

                    <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
                        <p>100% Original product.</p>
                        <p>Cash on delivery is available on this product.</p>
                        <p>Easy return and exchange policy within 7 days.</p>
                    </div>
                </div>
            </div>

            {/*----------Description and Review Section ----------*/}
            <div className="mt-20">
                <div className="flex">
                    <b className="border px-5 py-2 text-sm bg-gray-100">Description</b>
                    <p className="border px-5 py-2 text-sm cursor-pointer hover:bg-gray-50">
                        Reviews (122)
                    </p>
                </div>
                <div className="flex flex-col gap-4 border px-6 py-6 text-sm text-gray-600 leading-relaxed">
                    <p>
                        An e-commerce website is an online platform that facilitates the
                        buying and selling of products or services over the internet. It
                        serves as a virtual marketplace where businesses and individuals can
                        showcase their products, interact with customers, and conduct
                        transactions without the need for a physical presence. E-commerce
                        websites have gained immense popularity due to their convenience,
                        accessibility, and the global reach they offer.
                    </p>
                    <p>
                        E-commerce websites typically display products or services along
                        with detailed descriptions, images, prices, and any available
                        variations (e.g., sizes, colors). Each product usually has its own
                        dedicated page with relevant information.
                    </p>
                </div>
            </div>

            {/*---------display related Product--------------*/}
            <RelatedProduct category={productData.category}
                subCategory={productData.subCategory} />
        </div>
    ) : (
        <div className="opacity-0"></div>
    );
};

export default Product;
