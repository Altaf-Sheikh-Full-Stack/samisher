import React, { useEffect, useState } from "react";
import "./Img.css";

interface ImageProps {
    lowRes?: string;
    highRes: string;
    alt?: string;
    className?: string;
    width?: number | string;
    height?: number | string;
    objectFit?: React.CSSProperties["objectFit"];
    objectPosition?: React.CSSProperties["objectPosition"];
    priority?: boolean;
}

const Image = ({
    lowRes,
    highRes,
    alt = "",
    className = "",
    width,
    height,
    objectFit = "cover",
    objectPosition = "center",
    priority = false,
}: ImageProps) => {
    const [isHighResLoaded, setIsHighResLoaded] = useState(false);

    // Whenever the high-res URL changes (tab switch), reset to low-res first so
    // the placeholder shows while the new high-res image loads. No caching —
    // every tab switch reloads the high-res image fresh.
    useEffect(() => {
        setIsHighResLoaded(false);
    }, [highRes]);

    // Preload the high-res image whenever it changes. Always wait for the
    // actual image load before revealing high-res — even when lowRes === highRes
    // (as in Process.tsx where both point to the same URL).
    useEffect(() => {
        const image = new window.Image();

        image.src = highRes;

        image.onload = () => {
            setIsHighResLoaded(true);
        };

        image.onerror = () => {
            // Keep showing the low-res image if high-res fails to load.
            setIsHighResLoaded(false);
        };

        return () => {
            image.onload = null;
            image.onerror = null;
        };
    }, [highRes]);

    const containerStyle: React.CSSProperties = {
        width,
        height,
    };

    const imageStyle: React.CSSProperties = {
        objectFit,
        objectPosition,
    };

    return (
        <div
            className={`Image ${className}`}
            style={containerStyle}
        >
            {/* Low resolution image */}
            <img
                src={lowRes}
                alt={alt}
                className={`Image-low ${
                    isHighResLoaded ? "Image-low-hidden" : ""
                }`}
                style={imageStyle}
                loading="eager"
                decoding="async"
            />

            {/* High resolution image */}
            <img
                src={highRes}
                alt={alt}
                className={`Image-high ${
                    isHighResLoaded ? "Image-high-visible" : ""
                }`}
                style={imageStyle}
                loading={priority ? "eager" : "lazy"}
                decoding="async"
            />
        </div>
    );
};

export default Image;