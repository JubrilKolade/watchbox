import { useState } from "react";
import { ActivityIndicator, ImageProps, View } from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming
} from "react-native-reanimated";

interface AnimatedImageProps extends ImageProps {
    containerStyle?: any;
}

export const AnimatedImage = ({
    containerStyle,
    style,
    ...props
}: AnimatedImageProps) => {
    const [loading, setLoading] = useState(true);
    const opacity = useSharedValue(0);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            opacity: opacity.value,
        };
    });

    const handleLoadEnd = () => {
        setLoading(false);
        opacity.value = withTiming(1, { duration: 500 });
    };

    return (
        <View className="overflow-hidden" style={containerStyle}>
            {loading && (
                <View className="absolute inset-0 flex items-center justify-center bg-dark-100 z-10">
                    <ActivityIndicator color="#AB8BFF" />
                </View>
            )}
            <Animated.Image
                {...props}
                style={[style, animatedStyle]}
                onLoadEnd={handleLoadEnd}
            />
        </View>
    );
};
