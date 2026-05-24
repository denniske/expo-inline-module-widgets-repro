import {AccessoryWidgetBackground, Text, VStack} from '@expo/ui/swift-ui';
import {containerBackground, font, foregroundStyle} from '@expo/ui/swift-ui/modifiers';
import {createWidget, type WidgetEnvironment} from 'expo-widgets';

type AABuildsProps = {
    count: number;
};

const AABuilds = (props: AABuildsProps, environment: WidgetEnvironment) => {
    'widget';
    return (
        <VStack modifiers={[containerBackground(environment.colorScheme === 'light' ? '#ffffff' : '#000000', 'widget')]}>
            <Text modifiers={[font({weight: 'bold', size: 16})]}>
                Count: {props.count}
            </Text>
            <Text>Family: {environment.widgetFamily}</Text>
        </VStack>
    );
};

export default createWidget('AABuilds', AABuilds);

// Text modifiers foregroundStyle('#000000')
