import React, { useState, useEffect } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import { Gyroscope } from 'expo-sensors';
import { estilos } from './styles';
import alunos from './alunos.json';
import objetos from './objetos.json'
import jogos from './jogos.json'
import palavras from './palavras.json'
import cores from './cores.json'



const obterCorAleatoria = (corAtual) => {
  const outrasCores = cores.filter(cor => cor !== corAtual);
  return outrasCores[Math.floor(Math.random() * outrasCores.length)];
};

export default function App() {


  const [palavra, definirPalavra] = useState('');
  const [corFundo, definirCorFundo] = useState('white');
  const [corTexto, definirCorTexto] = useState('black');
  const [inscricao, definirInscricao] = useState(null);
  const [telaInicial, definirTelaInicial] = useState(true);
  const [permiteSensor, definirPermiteSensor] = useState(false);
  const [telaTema, definirTelaTema] = useState(false);
  const [tema, setTema] = useState(alunos);
  const [tempo, definirTempo] = useState(60);

  let ultimaTroca = Date.now();

  useEffect(() => {
    if (permiteSensor) {
      sortearPalavra();
      iniciarSensor();
      return () => pararSensor();
    }
  }, [permiteSensor]);

  useEffect(() => {
  const intervalo = setInterval(() => {
    definirTempo((tempoAtual) => {
      if (tempoAtual === 1) {
        sortearPalavra(); 
        return 30; 
      }
      return tempoAtual - 1;
    });
  }, 1000);

  return () => clearInterval(intervalo);
}, []);

  const iniciarSensor = () => {
    const sub = Gyroscope.addListener(({ x, y, z }) => {
      const agora = Date.now();

      // console.log(`Movimento - x:${x.toFixed(2)} y:${y.toFixed(2)} z:${z.toFixed(2)}`);

      if (z < -2 && agora - ultimaTroca > 3000) {
        ultimaTroca = agora;

        const novaPalavra = tema[Math.floor(Math.random() * tema.length)];
        const novaCorTexto = corTexto === 'white' ? 'black' : 'white';
        const novaCorFundo = obterCorAleatoria(corFundo);

        definirPalavra(novaPalavra);
        definirCorTexto(novaCorTexto);
        definirCorFundo(novaCorFundo);
      }
    });

    definirInscricao(sub);
  };

  const pararSensor = () => {
    inscricao && inscricao.remove();
    definirInscricao(null);
  };

  const sortearPalavra = () => {
    const novaPalavra = tema[Math.floor(Math.random() * tema.length)];
    const novaCorTexto = corTexto === 'white' ? 'black' : 'white';
    const novaCorFundo = obterCorAleatoria(corFundo);

    definirPalavra(novaPalavra);
    definirCorTexto(definirCorTexto(cor => cor === 'white' ? 'black' : 'white'));
    definirCorFundo(novaCorFundo);
  };


//TEMAS 
  const renderTelaTema = () => (
    <View style={[estilos.tela, { backgroundColor: "white", }]}>
      <Text style={estilos.titulo}>Escolha o tema:</Text>

      <TouchableOpacity
        style={estilos.botao}
        onPress={() => {
          setTema(alunos);
          definirTelaTema(false);
          definirTelaInicial(false);
        }}
      >
        <Text style={estilos.textoBotao}>Alunos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={estilos.botao}
        onPress={() => {
          setTema(objetos);
          definirTelaTema(false);
          definirTelaInicial(false);
        }}
      >
        <Text style={estilos.textoBotao}>objetos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={estilos.botao}
        onPress={() => {
          setTema(jogos);
          definirTelaTema(false);
          definirTelaInicial(false);
        }}
      >
        <Text style={estilos.textoBotao}>jogos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={estilos.botao}
        onPress={() => {
          setTema(palavras);
          definirTelaTema(false);
          definirTelaInicial(false);
        }}
      >
        <Text style={estilos.textoBotao}>palavras</Text>
      </TouchableOpacity>


    </View>
  )

  const renderTelaInicial = () => (
    <View style={[estilos.tela, { backgroundColor: "white" }]}>
      <Text style={estilos.titulo}>Adivinha quem sou?</Text>

      <Text style={estilos.instrucao}>
        Agite levemente o celular para trocar de palavra
      </Text>

      <Text style={estilos.instrucao}>
        Podemos jogar de duas formas diferentes:
      </Text>

      <Text style={estilos.instrucao}>
        1. Descobrir por pistas sem falar a palavra
      </Text>

      <Text style={estilos.instrucao}>
        2. Descobrir por mímicas
      </Text>

      <TouchableOpacity
        style={estilos.botao}
        onPress={() => {
          
          definirTelaInicial(false)}}
      >
        <Text style={estilos.textoBotao}>Continuar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={estilos.botao}
        onPress={() => {
          definirTelaInicial(false); 
          definirTelaTema(true);
        }}
      >
        <Text style={estilos.textoBotao}>Mudar Tema</Text>
      </TouchableOpacity>
    </View>
  );

  const renderPermissao = () => (
    <View style={[estilos.tela, { backgroundColor: '#FFFFFF' }]}>
      <Text style={estilos.titulo}>Permitir uso do giroscópio?</Text>

      <TouchableOpacity
        style={estilos.botao}
        onPress={() => {

          definirPermiteSensor(true)}}
      >
        <Text style={estilos.textoBotao}>Permitir</Text>
      </TouchableOpacity>
    </View>
  );

  const renderPalavra = () => (

    <View style={[estilos.tela, { backgroundColor: corFundo }]}>

      <Text style={estilos.timer}>
        Tempo: {tempo}s
      </Text>

      <Text style={[estilos.palavra, { color: corTexto }]}>
        {palavra}
      </Text>

      <TouchableOpacity
        style={estilos.botao}
        onPress={() => {
          definirTelaInicial(true)
          definirPermiteSensor(false)}}
      >
        <Text style={estilos.textoBotao}>Voltar para o menu</Text>
      </TouchableOpacity>

    </View>
  );

  if (telaInicial) return renderTelaInicial();
  if (telaTema) return renderTelaTema();
  if (!permiteSensor) return renderPermissao();
  return renderPalavra();
}