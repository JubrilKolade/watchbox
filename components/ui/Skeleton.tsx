import { useEffect } from "react";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
} from "react-native-reanimated";

interface SkeletonProps {
    width: number | string;
    height: number | string;
    radius?: number;
}

export default function Skeleton({ width, height, radius = 4 }: SkeletonProps) {
    const opacity = useSharedValue(0.5);

    useEffect(() => {
        opacity.value = withRepeat(
            withSequence(
                withTiming(1, { duration: 1000 }),
                withTiming(0.5, { duration: 1000 })
            ),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
    }));

    return (
        <Animated.View
            style={[
                { width: width as any, height: height as any, borderRadius: radius, backgroundColor: "#221F3D" },
                animatedStyle,
            ]}
        />
    );
}
