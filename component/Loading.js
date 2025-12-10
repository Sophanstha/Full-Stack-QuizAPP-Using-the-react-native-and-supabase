import { View, Text } from 'react-native'
import React from 'react'
import { ActivityIndicator, MD2Colors } from 'react-native-paper';

const Loading = ({loadingVissible}) => {
  return (
     <ActivityIndicator animating={loadingVissible} color={MD2Colors.red800} />
  )
}

export default Loading