import React, {Component} from 'react';
import { Text, View, Image, FlatList, TouchableOpacity} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { QuranListJuzTabProps } from '../navigation/type';
import Styles from '../Style';
import { DATA_JUZ } from '../data/Quran';

const QuranListJuz = ({route, navigation}:QuranListJuzTabProps) => {
  return (
    
      <SafeAreaView style={Styles.container} edges={['bottom']}>

        <View>
        <FlatList
          data={DATA_JUZ}
          renderItem={
            ({item}) =>
              <TouchableOpacity onPress={() => 
                navigation.navigate('QuranDetailJuz', {
                  juzId: item.id
                })
              }
              style={Styles.surahItem}> 

                <View style={Styles.numberCircle}>
                  <Text>{item.id}</Text>
                </View>

                <View style={Styles.surahInfo}>
                  <Text style={Styles.surahName}>
                    Juz {item.id}
                  </Text>
                  <Text style={Styles.description}>
                    {item.start}
                  </Text>
                </View>

              </TouchableOpacity>
          }
          keyExtractor={item => String(item.id)}
      />
        </View>
      </SafeAreaView> 
    )
}

export default QuranListJuz;
