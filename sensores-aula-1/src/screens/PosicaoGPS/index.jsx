import { useEffect, useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import * as Location from 'expo-location';

export default function App() {
  const [address, setAddress] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    async function getAddress() {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== 'granted') {
          setErrorMsg('Permissão de localização negada.');
          return;
        }

        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        const results = await Location.reverseGeocodeAsync({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });

        if (results && results.length > 0) {
          setAddress(results[0]);
        } else {
          setErrorMsg('Não foi possível encontrar o endereço.');
        }
      } catch (error) {
        setErrorMsg(`Erro ao obter endereço: ${error.message}`);
      }
    }

    getAddress();
  }, []);
//
  return (
    <View style={styles.container}>
      {errorMsg ? (
        <Text style={styles.error}>{errorMsg}</Text>
      ) : address ? (
        <View>
          <Text style={styles.label}>Rua</Text>
          <Text style={styles.value}>{address.street ?? '—'}</Text>

          <Text style={styles.label}>Número (aprox.)</Text>
          <Text style={styles.value}>{address.streetNumber ?? '—'}</Text>

          <Text style={styles.label}>Bairro</Text>
          <Text style={styles.value}>{address.subregion ?? address.district ?? address.neighborhood ?? '—'}</Text>

          <Text style={styles.label}>CEP</Text>
          <Text style={styles.value}>{address.postalCode ?? '—'}</Text>

          <Text style={styles.label}>Cidade</Text>
          <Text style={styles.value}>{address.city ?? '—'}</Text>

          <Text style={styles.label}>Estado</Text>
          <Text style={styles.value}>{address.region ?? '—'}</Text>
        </View>
      ) : (
        <Text style={styles.loading}>Carregando...</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },

  label: {
    fontWeight: 'bold',
    marginTop: 8,
  },

  value: {
    fontSize: 16,
  },

  loading: {
    fontSize: 16,
    textAlign: 'center',
  },

  error: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
  },
});
