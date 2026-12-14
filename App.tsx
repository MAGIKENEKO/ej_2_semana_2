import React from 'react'
import { ScrollView, StyleSheet, useColorScheme, View } from 'react-native'
import {Appbar,Avatar,Badge,Button,Card,Chip,Divider,FAB,List,MD3LightTheme,PaperProvider,ProgressBar,Searchbar,SegmentedButtons,Surface,Text,TextInput,useTheme} from 'react-native-paper'
import { temaClaro } from './themes/TemaClaro';
import { temaOscuro } from './themes/TemaOscuro';



export function getRootComponent() {
  const esquema = useColorScheme();
  const tema = esquema === "dark" ? temaOscuro : temaClaro
  return (
    
    <PaperProvider theme={tema}>
      <App/>
    </PaperProvider>
    
  )
}

export default function App() {
  const tema = useTheme()

  return (
    <View
      style={[
        styles.contenedorPrincipal,
        { backgroundColor: tema.colors.background }
      ]}
    >
      <Appbar.Header elevated={true} style={{ backgroundColor: tema.colors.primary }}>
        <Appbar.Action icon="menu" iconColor={tema.colors.onPrimary} />
        <Appbar.Content title="Excursiones Roberto" titleStyle={{ color: tema.colors.onPrimary, fontWeight: 'bold' }}/>   
        <Appbar.Action icon="bell-outline" iconColor={tema.colors.onPrimary}/>
        <Avatar.Icon icon="account" size={36} style={[{marginRight:12},{backgroundColor: tema.colors.secondary}]}/>
      </Appbar.Header>

      <ScrollView showsVerticalScrollIndicator={false}>
      <View style={[{padding:16},{paddingBottom:100},{gap:16}]}>
         <Searchbar
            placeholder="Buscar ofertas"
            
            iconColor={tema.colors.onSurface}
            placeholderTextColor={tema.colors.onSurfaceVariant}
            inputStyle={{ color: tema.colors.onSurface }}
            style={{
              marginTop: 8,
              backgroundColor: tema.colors.background,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: tema.colors.outline,
            }}
          />
          <SegmentedButtons
            value="ofertas"
            style={{marginTop:8}}
            buttons={
              [
                {value:"home", label:"Inicio",icon:"home-outline"},
                {value:"ofertas", label:"Ofertas",icon:"chart-line"},
                {value:"settings", label:"Ajustes",icon:"cog-outline"}
              ]
            }
          />

          <Card
            mode="elevated"
            elevation={2}
            style={{ marginTop: 8, backgroundColor: tema.colors.surface }}>
            <Card.Cover source={require("./assets/alhambra.jpg")}/>
            <Card.Title title="Visita la Alhambra" subtitle="Granada, España" 
              left={() => (
              <Avatar.Icon icon="castle" size={42} style={{backgroundColor: tema.colors.primaryContainer}}/>
              )}
              right={(props) => (
                <Badge {...props} style={{marginRight:16}}>Alta demanda</Badge>
              )}/>
              <Card.Content>
                <Text variant="bodyMedium">
                  La Alhambra es un conjunto monumental de origen nazarí situado en Granada, reconocido por su impresionante arquitectura, jardines y palacios.
                </Text>
                <View style={styles.fila}>
                  <Chip icon="check-circle">Activo</Chip>
                  <Chip icon="calendar">Fechas libres</Chip>
                  <Chip icon="star-outline">Favorito</Chip>
                </View>
                <Text variant="labelMedium" style={{marginTop:20}}>Plazas libres</Text>
                <ProgressBar progress={0.72} color={tema.colors.primary}  style={{marginTop:8}}/>
                <Card.Actions>
                  <Button>Cancelar</Button>
                  <Button>Abrir</Button>
                </Card.Actions>
              </Card.Content>
          </Card>
          <Surface elevation={2} style={[{marginTop:8},{backgroundColor:tema.colors.surface},{borderRadius:tema.roundness}]}>
              <List.Item title="Notificaciones" description="Recibir avisos de nuevas ofertas"
                         left={(props)=> (
                          <List.Icon {...props} icon="bell-outline"/>
                         )}
              />
              <Divider/>
              <List.Item title="Tema" description="Cambiar el tema de colores de la app"
                         left={(props)=> (
                          <List.Icon {...props} icon="palette-outline"/>
                         )}
              />
          </Surface>
          <TextInput mode='outlined' label="Presupuesto disponible" style={{marginTop:8}}
                     left={<TextInput.Icon icon="cash" />}
                     right={<TextInput.Icon icon="currency-eur" />}
          />
          <Button mode='contained-tonal' icon="tag-outline">
            Mostrar ofertas
          </Button>
      </View>
      </ScrollView>
      <FAB icon="plus" label='Nuevo' color={tema.colors.primary} style={[styles.fab,{backgroundColor:tema.colors.onPrimary}]}/>
    </View>
  )
}

const styles = StyleSheet.create({
  contenedorPrincipal: {
    flex: 1,
  },
  fila: {
    flexDirection: "row",
    gap: 8,
    marginTop: 16
  },
  fab: {
    position:"absolute",
    right:16,
    bottom:16
  }
})