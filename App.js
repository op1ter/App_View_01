import React from "react";
import { View, Text } from 'react-native' ;

function App(){
  return(
    <View style={{ backgroundColor: 'blue', height: "100%", width: "300px"}}>
      <View style={{ backgroundColor: 'orange', height: "20%", width: "100%" }}>
        <Text>COMPONENTE VIEW</Text>
        <Text>Pedro Alves Pire</Text>
        <Text>João Felipe</Text>
        <Text>dd/mm/aaaa</Text>
      </View>
      <View style={{ backgroundColor: 'yellow', height: "70%", width: "100px" }}>
        <Text>COMPONENTE VIEW</Text>
        <Text>Pedro Alves Pire</Text>
        <Text>João Felipe</Text>
        <Text>dd/mm/aaaa</Text>
      </View>
      <View style={{ backgroundColor: 'red', height: "10%", width: "200px" }}>
        <Text>COMPONENTE VIEW</Text>
        <Text>Pedro Alves Pire</Text>
        <Text>João Felipe</Text>
        <Text>dd/mm/aaaa</Text>
      </View>
    </View>
 );
}
export default App;