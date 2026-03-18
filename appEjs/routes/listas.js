var express = require('express');
var router = express.Router();

router.get('/', function(req, res){
  res.render('listas',{
    title: 'Listas Pokémon',
    pokemons: ['Chimchar','Piplup','Turtwig','Pikachu','Eevee'],
    tipos: ['Fogo','Água','Grama','Elétrico','Normal'],
    cidades: ['Pallet','Jubilife','Oreburgh','Eterna','Snowpoint'],
    itens: ['Pokebola','Poção','Reviver','Super Poção','Antídoto'],
    treinadores: ['Ash','Misty','Brock','Dawn','Gary']
  });
});

module.exports = router;