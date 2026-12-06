import { StatusBar } from 'expo-status-bar';
import { ReactNode, useState } from 'react';
import { FlatList, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { theme } from './theme';

const items: string[] = [];
for (let i = 1; i <= 1000; i++) {
  items.push('Item ' + i);
}

function Button({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

function Card({ children }: { children: ReactNode }) {
  return <View style={styles.card}>{children}</View>;
}

function Title({ text }: { text: string }) {
  return <Text style={styles.title}>{text}</Text>;
}

export default function App() {
  const [screen, setScreen] = useState('list');
  const [listType, setListType] = useState('flatlist');

  let content;

  if (screen === 'list') {
    content = (
      <View style={styles.page}>
        <Title text="List performance" />
        <View style={styles.row}>
          <Button title="ScrollView" onPress={() => setListType('scrollview')} />
          <Button title="FlatList" onPress={() => setListType('flatlist')} />
        </View>
        <Text style={styles.caption}>Showing: {listType}</Text>
        {listType === 'scrollview' ? (
          <ScrollView>
            {items.map((item) => (
              <Text key={item} style={styles.rowText}>
                {item}
              </Text>
            ))}
          </ScrollView>
        ) : (
          <FlatList
            data={items}
            keyExtractor={(item) => item}
            renderItem={({ item }) => <Text style={styles.rowText}>{item}</Text>}
          />
        )}
      </View>
    );
  }

  if (screen === 'flexbox') {
    content = (
      <View style={styles.flexPage}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Header</Text>
        </View>
        <ScrollView style={styles.body}>
          {items.slice(0, 20).map((item) => (
            <Card key={item}>
              <Text style={styles.rowText}>{item}</Text>
            </Card>
          ))}
        </ScrollView>
        <View style={styles.footer}>
          <Text style={styles.caption}>Footer</Text>
        </View>
      </View>
    );
  }

  if (screen === 'card') {
    content = (
      <View style={styles.page}>
        <Title text="Platform styling" />
        <Card>
          <Text style={styles.rowText}>Running on: {Platform.OS}</Text>
        </Card>
      </View>
    );
  }

  if (screen === 'theme') {
    content = (
      <View style={styles.page}>
        <Title text="Design tokens" />
        <Card>
          <Button title="Themed button" onPress={() => {}} />
        </Card>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.app}>
      <View style={styles.nav}>
        <Button title="List" onPress={() => setScreen('list')} />
        <Button title="Flexbox" onPress={() => setScreen('flexbox')} />
        <Button title="Card" onPress={() => setScreen('card')} />
        <Button title="Theme" onPress={() => setScreen('theme')} />
      </View>
      {content}
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  nav: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.small,
    padding: theme.spacing.medium,
  },
  page: {
    flex: 1,
    padding: theme.spacing.medium,
  },
  flexPage: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    gap: theme.spacing.small,
    marginBottom: theme.spacing.small,
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: theme.spacing.medium,
    borderRadius: theme.radius.small,
  },
  buttonText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.body,
    fontWeight: '600',
  },
  title: {
    fontSize: theme.fontSize.title,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: theme.spacing.small,
  },
  caption: {
    fontSize: theme.fontSize.caption,
    color: theme.colors.muted,
    marginBottom: theme.spacing.small,
  },
  rowText: {
    fontSize: theme.fontSize.body,
    color: theme.colors.text,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.radius.medium,
    padding: theme.spacing.medium,
    marginBottom: theme.spacing.small,
    ...(Platform.OS === 'ios'
      ? {
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.2,
          shadowRadius: 8,
        }
      : { elevation: 6 }),
  },
  header: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.medium,
    backgroundColor: theme.colors.primary,
  },
  headerText: {
    fontSize: theme.fontSize.title,
    fontWeight: '700',
    color: theme.colors.white,
  },
  body: {
    flex: 1,
    padding: theme.spacing.medium,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: theme.spacing.medium,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    backgroundColor: theme.colors.white,
  },
});
