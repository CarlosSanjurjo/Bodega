/* Guía de vinos y aceites de La Bodega de Papá.
   Denominaciones de vino y de aceite: listado oficial del Ministerio de Agricultura
   (MAPA, actualizado a 2 de julio de 2026), más las DOP de aceite registradas después
   (Sierras de Espadán y Calderona, 31/07/2026; Valle del Tiétar, 29/09/2026).
   Uvas, regiones del mundo, vinos y aceites conocidos: selección de referencia. */
window.CAT=(()=>{
const C={updated:'diciembre de 2026'};

/* ---------- Vino: denominaciones españolas ----------
   [nombre, categoría, comunidad, uvas principales, nota, alias separados por |] */
C.wineDO=[
 ['Rioja','DOCa','La Rioja, País Vasco y Navarra','Tempranillo, Garnacha, Graciano, Mazuelo, Viura','La denominación más conocida de España. Tintos de crianza clásicos; subzonas Rioja Alta, Rioja Alavesa y Rioja Oriental.','Rioja Alta|Rioja Alavesa|Rioja Oriental|Rioja Baja'],
 ['Priorat','DOCa','Cataluña','Garnacha, Cariñena','Tintos potentes y minerales de suelos de pizarra (llicorella), en Tarragona.','Priorato'],

 ['Cava','DO','Varias comunidades (sobre todo Cataluña)','Macabeo, Xarel·lo, Parellada, Chardonnay','Espumoso elaborado por el método tradicional. La mayoría se hace en el Penedès.',''],
 ['Jumilla','DO','Murcia y Castilla-La Mancha','Monastrell','Tintos cálidos y carnosos de Monastrell, entre Murcia y Albacete.',''],
 ['Condado de Huelva','DO','Andalucía','Zalema, Palomino, Listán de Huelva','Blancos jóvenes de Zalema y vinos generosos.',''],
 ['Granada','DO','Andalucía','Vijiriego, Tempranillo, Cabernet Sauvignon','Viñedos de altura en la provincia de Granada.',''],
 ['Jerez-Xérès-Sherry','DO','Andalucía','Palomino, Pedro Ximénez, Moscatel','Vinos generosos: fino, amontillado, oloroso, palo cortado y Pedro Ximénez.','Jerez|Sherry|Xérès|Jerez Xeres Sherry'],
 ['Málaga','DO','Andalucía','Pedro Ximénez, Moscatel','Vinos dulces y de licor con larga historia.',''],
 ['Manzanilla-Sanlúcar de Barrameda','DO','Andalucía','Palomino','La manzanilla: crianza bajo velo de flor junto a la desembocadura del Guadalquivir.','Manzanilla|Sanlúcar de Barrameda'],
 ['Montilla-Moriles','DO','Andalucía','Pedro Ximénez','Finos, amontillados y dulces de Pedro Ximénez, en el sur de Córdoba.','Montilla|Moriles'],
 ['Sierras de Málaga','DO','Andalucía','Moscatel, Tempranillo, Syrah','Vinos tranquilos de la Serranía de Ronda y la Axarquía.','Serranía de Ronda'],
 ['Calatayud','DO','Aragón','Garnacha','Garnachas de viñas viejas y de altura.',''],
 ['Campo de Borja','DO','Aragón','Garnacha','Se presenta como «el imperio de la Garnacha», al pie del Moncayo.',''],
 ['Cariñena','DO','Aragón','Garnacha, Cariñena, Tempranillo','Una de las denominaciones más antiguas de España (1932).',''],
 ['Somontano','DO','Aragón','Cabernet Sauvignon, Merlot, Chardonnay, Moristel, Parraleta','Al pie del Pirineo oscense; mezcla uvas autóctonas e internacionales.',''],
 ['Urbezo','DO','Aragón','','Denominación aragonesa de reconocimiento reciente.',''],
 ['Binissalem','DO','Islas Baleares','Manto Negro, Callet, Moll','Centro de Mallorca.','Binissalem-Mallorca'],
 ['Pla i Llevant','DO','Islas Baleares','Callet, Manto Negro, Prensal','Llanura central y levante de Mallorca.',''],
 ['Abona','DO','Canarias','Listán Blanco, Listán Negro','Sur de Tenerife, con algunos de los viñedos más altos de Europa.',''],
 ['El Hierro','DO','Canarias','Listán Blanco, Vijariego, Listán Negro','La isla más pequeña de las Canarias.',''],
 ['Gran Canaria','DO','Canarias','Listán Negro, Listán Blanco','Toda la isla de Gran Canaria.',''],
 ['La Gomera','DO','Canarias','Forastera, Listán Negro','Blancos de Forastera gomera.',''],
 ['La Palma','DO','Canarias','Malvasía, Listán Prieto, Negramoll','Famosa por su Malvasía dulce y el «vino de tea».',''],
 ['Lanzarote','DO','Canarias','Malvasía Volcánica, Listán Negro','Viñas plantadas en hoyos de ceniza volcánica, en La Geria.',''],
 ['Tacoronte-Acentejo','DO','Canarias','Listán Negro, Negramoll','Norte de Tenerife; la primera D.O. de Canarias.',''],
 ['Valle de Güímar','DO','Canarias','Listán Blanco','Este de Tenerife.',''],
 ['Valle de la Orotava','DO','Canarias','Listán Blanco, Listán Negro','Norte de Tenerife; viñas en cordón trenzado.',''],
 ['Ycoden-Daute-Isora','DO','Canarias','Listán Blanco, Listán Negro','Noroeste de Tenerife.',''],
 ['Arlanza','DO','Castilla y León','Tempranillo','Entre Burgos y Palencia.',''],
 ['Arribes','DO','Castilla y León','Juan García, Rufete, Malvasía','Arribes del Duero, en la frontera con Portugal (Zamora y Salamanca).','Arribes del Duero'],
 ['Bierzo','DO','Castilla y León','Mencía, Godello','Tintos frescos de Mencía en el oeste de León.','El Bierzo'],
 ['Cigales','DO','Castilla y León','Tempranillo, Garnacha','Famosa por sus rosados (claretes), al norte de Valladolid.',''],
 ['León','DO','Castilla y León','Prieto Picudo, Albarín','Antes llamada Tierra de León; uvas autóctonas Prieto Picudo y Albarín.','Tierra de León'],
 ['Ribera del Duero','DO','Castilla y León','Tinto Fino (Tempranillo), Cabernet Sauvignon, Merlot','Tintos de referencia a orillas del Duero, en Burgos, Valladolid, Soria y Segovia.','Ribera'],
 ['Rueda','DO','Castilla y León','Verdejo, Sauvignon Blanc','La gran zona de blancos de Verdejo, sobre todo en Valladolid.',''],
 ['Tierra del Vino de Zamora','DO','Castilla y León','Tempranillo, Malvasía','Sur de la provincia de Zamora.',''],
 ['Toro','DO','Castilla y León','Tinta de Toro (Tempranillo)','Tintos potentes y concentrados de Zamora.',''],
 ['Almansa','DO','Castilla-La Mancha','Garnacha Tintorera, Monastrell','Albacete; tierra de la Garnacha Tintorera.',''],
 ['Campo de Calatrava','DO','Castilla-La Mancha','Tempranillo, Airén','Ciudad Real; denominación de reconocimiento reciente.',''],
 ['La Mancha','DO','Castilla-La Mancha','Airén, Tempranillo (Cencibel)','La mayor extensión de viñedo del mundo bajo una misma denominación.','Mancha'],
 ['Manchuela','DO','Castilla-La Mancha','Bobal, Monastrell','Entre Cuenca y Albacete.',''],
 ['Méntrida','DO','Castilla-La Mancha','Garnacha','Garnachas del norte de Toledo, cerca de Gredos.',''],
 ['Mondéjar','DO','Castilla-La Mancha','Malvar, Tempranillo','Sur de Guadalajara.',''],
 ['Ribera del Júcar','DO','Castilla-La Mancha','Bobal, Tempranillo','Cuenca, a orillas del Júcar.',''],
 ['Uclés','DO','Castilla-La Mancha','Tempranillo','Entre Cuenca y Toledo.',''],
 ['Valdepeñas','DO','Castilla-La Mancha','Tempranillo (Cencibel), Airén','Ciudad Real; tintos clásicos de buena relación calidad-precio.',''],
 ['Alella','DO','Cataluña','Pansa Blanca (Xarel·lo)','Una de las más pequeñas, en el Maresme (Barcelona).',''],
 ['Catalunya','DO','Cataluña','Tempranillo, Garnacha, Macabeo, Xarel·lo','Abarca toda Cataluña; permite mezclar uvas de distintas zonas.','Cataluña'],
 ['Conca de Barberà','DO','Cataluña','Trepat, Parellada, Macabeo','Tarragona; tierra del Trepat.',''],
 ['Costers del Segre','DO','Cataluña','Tempranillo, Macabeo, Cabernet Sauvignon','Lleida, interior de Cataluña.',''],
 ['Empordà','DO','Cataluña','Garnacha, Cariñena','Girona, junto a la Costa Brava.','Ampurdán'],
 ['Montsant','DO','Cataluña','Garnacha, Cariñena','Rodea al Priorat; tintos más asequibles con un perfil parecido.',''],
 ['Penedès','DO','Cataluña','Xarel·lo, Macabeo, Parellada','Barcelona; blancos, tintos y la cuna del cava.','Penedés'],
 ['Pla de Bages','DO','Cataluña','Picapoll','Centro de Cataluña (Manresa).',''],
 ['Tarragona','DO','Cataluña','Garnacha, Macabeo, Cariñena','Incluye vinos dulces y rancios.',''],
 ['Terra Alta','DO','Cataluña','Garnacha Blanca','Sur de Tarragona; referencia en Garnacha Blanca.',''],
 ['Ribera del Guadiana','DO','Extremadura','Tempranillo, Cayetana Blanca, Pardina','La denominación de Extremadura, en Badajoz y Cáceres.',''],
 ['Monterrei','DO','Galicia','Godello, Treixadura, Mencía','Ourense, junto a la frontera portuguesa.',''],
 ['Rías Baixas','DO','Galicia','Albariño','Blancos de Albariño en Pontevedra y A Coruña.','Rias Baixas'],
 ['Ribeira Sacra','DO','Galicia','Mencía, Godello','Viticultura heroica en los cañones del Sil y del Miño.',''],
 ['Ribeiro','DO','Galicia','Treixadura, Godello, Torrontés','Ourense; blancos con siglos de historia.',''],
 ['Valdeorras','DO','Galicia','Godello, Mencía','Ourense; la casa del Godello.',''],
 ['Vinos de Madrid','DO','Comunidad de Madrid','Garnacha, Albillo Real, Malvar, Tempranillo','Subzonas de Arganda, Navalcarnero, San Martín de Valdeiglesias y El Molar.',''],
 ['Bullas','DO','Región de Murcia','Monastrell','Noroeste de Murcia.',''],
 ['Yecla','DO','Región de Murcia','Monastrell','Norte de Murcia.',''],
 ['Navarra','DO','Navarra','Garnacha, Tempranillo, Cabernet Sauvignon, Chardonnay','Tintos y famosos rosados de Garnacha.',''],
 ['Arabako Txakolina','DO','País Vasco','Hondarrabi Zuri','Txakoli de Álava.','Txakolí de Álava|Chacolí de Álava'],
 ['Bizkaiko Txakolina','DO','País Vasco','Hondarrabi Zuri','Txakoli de Bizkaia.','Txakolí de Bizkaia|Chacolí de Bizkaia'],
 ['Getariako Txakolina','DO','País Vasco','Hondarrabi Zuri, Hondarrabi Beltza','Txakoli de Getaria (Gipuzkoa), fresco y ligeramente espumoso.','Txakolí de Getaria|Chacolí de Getaria|Getaria'],
 ['Alicante','DO','Comunidad Valenciana','Monastrell, Moscatel','Tintos de Monastrell y el histórico Fondillón.',''],
 ['Utiel-Requena','DO','Comunidad Valenciana','Bobal','La gran zona de la Bobal, en el interior de Valencia.',''],
 ['Valencia','DO','Comunidad Valenciana','Moscatel, Merseguera, Monastrell','Incluye el Moscatel de Valencia.',''],

 ['Aylés','Pago','Aragón','','Vino de pago en Zaragoza (Pago Aylés).','Pago Aylés'],
 ['Abadía Retuerta','Pago','Castilla y León','Tempranillo, Cabernet Sauvignon, Syrah','Finca de Abadía Retuerta en Sardón de Duero (Valladolid).',''],
 ['Dehesa Peñalba','Pago','Castilla y León','','Vino de pago de Castilla y León.',''],
 ['Urueña','Pago','Castilla y León','','Vino de pago en Valladolid.',''],
 ['Calzadilla','Pago','Castilla-La Mancha','','Vino de pago en Cuenca (Uribes Madero).','Pago Calzadilla'],
 ['Campo de La Guardia','Pago','Castilla-La Mancha','','Vino de pago en Toledo (Bodegas Martúe).',''],
 ['Casa del Blanco','Pago','Castilla-La Mancha','','Vino de pago en Ciudad Real.','Pago Casa del Blanco'],
 ['Dehesa del Carrizal','Pago','Castilla-La Mancha','Cabernet Sauvignon, Syrah, Chardonnay','Vino de pago en Ciudad Real.',''],
 ['Dominio de Valdepusa','Pago','Castilla-La Mancha','Cabernet Sauvignon, Syrah, Petit Verdot','El primer vino de pago de España (Marqués de Griñón, Toledo).','Valdepusa'],
 ['El Vicario','Pago','Castilla-La Mancha','','Vino de pago en Ciudad Real (Pago del Vicario).','Pago del Vicario'],
 ['Finca Élez','Pago','Castilla-La Mancha','','Vino de pago en Albacete (Manuel Manzaneque).',''],
 ['Guijoso','Pago','Castilla-La Mancha','','Vino de pago en Albacete.','Pago Guijoso'],
 ['La Jaraba','Pago','Castilla-La Mancha','','Vino de pago en Cuenca.','Pago La Jaraba'],
 ['Los Cerrillos','Pago','Castilla-La Mancha','','Vino de pago de Castilla-La Mancha.',''],
 ['Pago Florentino','Pago','Castilla-La Mancha','Tempranillo','Vino de pago en Ciudad Real (familia Arzuaga).',''],
 ['Río Negro','Pago','Castilla-La Mancha','','Vino de pago en Guadalajara.','Finca Río Negro'],
 ['Rosalejo','Pago','Castilla-La Mancha','','Vino de pago de Castilla-La Mancha.',''],
 ['Vallegarcía','Pago','Castilla-La Mancha','Syrah, Viognier','Vino de pago en los Montes de Toledo (Ciudad Real).','Pago de Vallegarcía'],
 ['Bolandin','Pago','Navarra','','Vino de pago en la Ribera de Navarra (Pago de Cirsus).',''],
 ['Pago de Arínzano','Pago','Navarra','Tempranillo, Merlot, Chardonnay','Vino de pago en Tierra Estella (Navarra).','Arínzano'],
 ['Pago de Otazu','Pago','Navarra','Cabernet Sauvignon, Merlot, Chardonnay','Vino de pago cerca de Pamplona.','Otazu'],
 ['Prado de Irache','Pago','Navarra','','Vino de pago junto al monasterio de Irache.',''],
 ['Chozas Carrascal','Pago','Comunidad Valenciana','','Vino de pago en Requena (Valencia).',''],
 ['El Terrerazo','Pago','Comunidad Valenciana','Bobal','Vino de pago de Mustiguillo, en Utiel (Valencia).','Finca Terrerazo'],
 ['Los Balagueses','Pago','Comunidad Valenciana','','Vino de pago en Requena (Valencia).',''],
 ['Tharsys','Pago','Comunidad Valenciana','','Vino de pago en Requena (Valencia).',''],
 ['Vera de Estenas','Pago','Comunidad Valenciana','','Vino de pago en Utiel (Valencia).',''],

 ['Lebrija','VC','Andalucía','Palomino, Moscatel','Vino de calidad de Sevilla.',''],
 ['Cangas','VC','Principado de Asturias','Albarín, Carrasquín, Verdejo Negro, Mencía','El vino de Asturias, en el suroeste de la región.',''],
 ['Islas Canarias','VC','Canarias','Listán Blanco, Listán Negro','Permite elaborar con uvas de todas las islas.',''],
 ['Cebreros','VC','Castilla y León','Garnacha, Albillo','Ávila, en la sierra de Gredos.',''],
 ['Sierra de Salamanca','VC','Castilla y León','Rufete','Sur de Salamanca; la uva Rufete.',''],
 ['Valles de Benavente','VC','Castilla y León','Prieto Picudo, Tempranillo','Norte de Zamora.',''],
 ['Valtiendas','VC','Castilla y León','Tempranillo','Segovia.','']
];

/* Vinos de la Tierra (IGP): [nombre, comunidad] */
C.wineIGP=[
 ['Ribera del Queiles','Aragón y Navarra'],
 ['Altiplano de Sierra Nevada','Andalucía'],['Bailén','Andalucía'],['Cádiz','Andalucía'],['Córdoba','Andalucía'],['Cumbres del Guadalfeo','Andalucía'],['Desierto de Almería','Andalucía'],['Laderas del Genil','Andalucía'],['Laujar-Alpujarra','Andalucía'],['Los Palacios','Andalucía'],['Norte de Almería','Andalucía'],['Ribera del Andarax','Andalucía'],['Sierra Norte de Sevilla','Andalucía'],['Sierra Sur de Jaén','Andalucía'],['Sierras de Las Estancias y Los Filabres','Andalucía'],['Torreperogil','Andalucía'],['Villaviciosa de Córdoba','Andalucía'],
 ['Bajo Aragón','Aragón'],['Ribera del Gállego-Cinco Villas','Aragón'],['Ribera del Jiloca','Aragón'],['Valdejalón','Aragón'],['Valle del Cinca','Aragón'],
 ['Formentera','Islas Baleares'],['Ibiza','Islas Baleares'],['Illes Balears','Islas Baleares'],['Isla de Menorca','Islas Baleares'],['Mallorca','Islas Baleares'],['Serra de Tramuntana-Costa Nord','Islas Baleares'],
 ['Costa de Cantabria','Cantabria'],['Liébana','Cantabria'],
 ['Castilla y León','Castilla y León'],
 ['Castilla','Castilla-La Mancha'],
 ['Extremadura','Extremadura'],
 ['Barbanza e Iria','Galicia'],['Betanzos','Galicia'],['Ribeiras do Morrazo','Galicia'],['Terras do Navia','Galicia'],['Valle del Miño-Ourense','Galicia'],
 ['Valles de Sadacia','La Rioja'],
 ['Campo de Cartagena','Región de Murcia'],['Murcia','Región de Murcia'],
 ['3 Riberas','Navarra'],
 ['Castelló','Comunidad Valenciana']
];

/* Regiones del mundo: [nombre, país, nota, alias] */
C.world=[
 ['Burdeos','Francia','Tintos de Cabernet Sauvignon y Merlot; Médoc, Saint-Émilion, Pomerol.','Bordeaux'],
 ['Médoc','Francia','Burdeos, orilla izquierda: Pauillac, Margaux, Saint-Julien, Saint-Estèphe.','Pauillac|Margaux|Saint-Julien|Saint-Estèphe|Haut-Médoc'],
 ['Saint-Émilion','Francia','Burdeos, orilla derecha; Merlot y Cabernet Franc.','Saint Emilion|Pomerol'],
 ['Sauternes','Francia','Vinos dulces de podredumbre noble, en Burdeos.',''],
 ['Borgoña','Francia','Pinot Noir y Chardonnay; Côte de Nuits, Côte de Beaune.','Bourgogne|Burgundy|Côte de Nuits|Côte de Beaune'],
 ['Chablis','Francia','Chardonnay del norte de Borgoña.',''],
 ['Beaujolais','Francia','Tintos ligeros de Gamay.',''],
 ['Champagne','Francia','Espumosos de método tradicional.','Champaña'],
 ['Valle del Ródano','Francia','Syrah y Garnacha: Côte-Rôtie, Hermitage, Châteauneuf-du-Pape.','Rhône|Côtes du Rhône|Châteauneuf-du-Pape|Hermitage|Côte-Rôtie'],
 ['Valle del Loira','Francia','Sauvignon Blanc (Sancerre), Chenin Blanc, Cabernet Franc.','Loire|Sancerre|Pouilly-Fumé'],
 ['Alsacia','Francia','Blancos de Riesling y Gewürztraminer.','Alsace'],
 ['Provenza','Francia','Rosados pálidos.','Provence'],
 ['Languedoc-Rosellón','Francia','Sur de Francia; tintos de Garnacha, Syrah y Cariñena.','Languedoc|Roussillon'],
 ['Toscana','Italia','Sangiovese: Chianti Classico, Brunello di Montalcino.','Chianti|Chianti Classico|Brunello di Montalcino|Montalcino'],
 ['Bolgheri','Italia','Costa toscana; los «supertoscanos».',''],
 ['Piamonte','Italia','Nebbiolo: Barolo y Barbaresco.','Piemonte|Barolo|Barbaresco'],
 ['Véneto','Italia','Amarone, Valpolicella y Prosecco.','Veneto|Amarone|Valpolicella|Prosecco'],
 ['Sicilia','Italia','Nero d\'Avola, Etna.','Etna'],
 ['Duero (Douro)','Portugal','Tintos del valle del Duero portugués.','Douro'],
 ['Oporto','Portugal','Vino de Oporto, dulce y fortificado.','Porto'],
 ['Vinho Verde','Portugal','Blancos frescos del norte de Portugal.',''],
 ['Alentejo','Portugal','Sur de Portugal; tintos cálidos.',''],
 ['Dão','Portugal','Touriga Nacional en el centro de Portugal.',''],
 ['Madeira','Portugal','Vinos fortificados de la isla de Madeira.',''],
 ['Mosela','Alemania','Riesling de laderas de pizarra.','Mosel'],
 ['Rheingau','Alemania','Riesling.',''],
 ['Wachau','Austria','Grüner Veltliner y Riesling.',''],
 ['Tokaj','Hungría','Vino dulce Tokaji Aszú.','Tokaji'],
 ['Napa Valley','Estados Unidos','California; Cabernet Sauvignon.','Napa'],
 ['Sonoma','Estados Unidos','California; Pinot Noir y Chardonnay.',''],
 ['Oregón','Estados Unidos','Pinot Noir.','Oregon|Willamette Valley'],
 ['Mendoza','Argentina','Malbec de altura.',''],
 ['Salta','Argentina','Torrontés y viñedos a gran altitud.','Cafayate'],
 ['Valle del Maipo','Chile','Cabernet Sauvignon.','Maipo'],
 ['Colchagua','Chile','Carménère y tintos potentes.',''],
 ['Casablanca','Chile','Blancos de clima fresco.',''],
 ['Barossa Valley','Australia','Shiraz.','Barossa'],
 ['Marlborough','Nueva Zelanda','Sauvignon Blanc.',''],
 ['Stellenbosch','Sudáfrica','Cabernet Sauvignon y Pinotage.','']
];

/* Uvas: [nombre, color T/B, otros nombres separados por |] */
C.grapes=[
 ['Tempranillo','T','Tinto Fino|Tinta del País|Tinta de Toro|Cencibel|Ull de Llebre|Tinta de Madrid'],
 ['Garnacha','T','Garnatxa|Garnacha Tinta|Grenache'],
 ['Garnacha Tintorera','T','Alicante Bouschet'],
 ['Graciano','T',''],['Mazuelo','T','Cariñena|Samsó|Mazuela|Carignan'],
 ['Monastrell','T','Mourvèdre|Mataró'],['Bobal','T',''],['Mencía','T',''],
 ['Prieto Picudo','T',''],['Juan García','T',''],['Rufete','T',''],['Mandó','T',''],
 ['Callet','T',''],['Manto Negro','T',''],['Listán Negro','T',''],['Negramoll','T',''],
 ['Sousón','T',''],['Caíño Tinto','T',''],['Brancellao','T',''],['Merenzao','T','Bastardo|Trousseau'],
 ['Moristel','T',''],['Parraleta','T',''],['Trepat','T',''],['Sumoll','T',''],
 ['Hondarrabi Beltza','T',''],['Forcallat','T',''],['Moravia Agria','T',''],
 ['Cabernet Sauvignon','T',''],['Cabernet Franc','T',''],['Merlot','T',''],['Syrah','T','Shiraz'],
 ['Pinot Noir','T','Pinot Negro'],['Petit Verdot','T',''],['Malbec','T',''],['Carménère','T',''],
 ['Nebbiolo','T',''],['Sangiovese','T',''],['Touriga Nacional','T',''],['Gamay','T',''],['Zinfandel','T','Primitivo'],['Pinotage','T',''],
 ['Verdejo','B',''],['Albariño','B','Alvarinho'],['Godello','B',''],['Treixadura','B',''],['Loureira','B','Loureiro'],
 ['Torrontés','B',''],['Caíño Blanco','B',''],['Viura','B','Macabeo'],['Xarel·lo','B','Xarello|Pansa Blanca'],
 ['Parellada','B',''],['Garnacha Blanca','B','Garnatxa Blanca'],['Malvasía','B','Malvasía Riojana|Subirat Parent'],
 ['Malvasía Volcánica','B',''],['Palomino','B','Palomino Fino|Listán de Huelva'],['Pedro Ximénez','B','PX'],
 ['Moscatel','B','Moscatel de Alejandría|Moscatel de grano menudo|Muscat'],['Airén','B',''],['Zalema','B',''],
 ['Listán Blanco','B',''],['Forastera','B',''],['Vijariego','B','Vijiriego|Vijiriega'],['Marmajuelo','B',''],
 ['Albillo','B','Albillo Real|Albillo Mayor'],['Malvar','B',''],['Merseguera','B',''],['Prensal','B','Moll'],
 ['Hondarrabi Zuri','B',''],['Albarín','B',''],['Doña Blanca','B',''],['Cayetana Blanca','B','Pardina'],
 ['Picapoll','B',''],['Chardonnay','B',''],['Sauvignon Blanc','B',''],['Riesling','B',''],
 ['Gewürztraminer','B',''],['Chenin Blanc','B',''],['Viognier','B',''],['Pinot Gris','B','Pinot Grigio'],
 ['Grüner Veltliner','B',''],['Sémillon','B',''],
 ['Corvina','T',''],['Rondinella','T',''],['Molinara','T',''],['Touriga Franca','T','']
];

/* Vinos conocidos: [nombre, bodega, región o D.O., tipo, uvas]
   Tipos: T tinto, B blanco, R rosado, E espumoso, D dulce, G generoso */
C.wines=[
 // Rioja
 ['Viña Ardanza','La Rioja Alta','Rioja','T','Tempranillo, Garnacha'],
 ['Viña Alberdi','La Rioja Alta','Rioja','T','Tempranillo'],
 ['Viña Arana','La Rioja Alta','Rioja','T','Tempranillo, Graciano'],
 ['Gran Reserva 904','La Rioja Alta','Rioja','T','Tempranillo, Graciano'],
 ['Castillo Ygay','Marqués de Murrieta','Rioja','T','Tempranillo, Mazuelo'],
 ['Marqués de Murrieta','Marqués de Murrieta','Rioja','T','Tempranillo, Garnacha, Mazuelo, Graciano'],
 ['Dalmau','Marqués de Murrieta','Rioja','T','Tempranillo, Cabernet Sauvignon, Graciano'],
 ['Marqués de Riscal','Marqués de Riscal','Rioja','T','Tempranillo, Graciano, Mazuelo'],
 ['Barón de Chirel','Marqués de Riscal','Rioja','T','Tempranillo'],
 ['Viña Tondonia','R. López de Heredia','Rioja','T','Tempranillo, Garnacha, Graciano, Mazuelo'],
 ['Viña Bosconia','R. López de Heredia','Rioja','T','Tempranillo, Garnacha'],
 ['Viña Cubillo','R. López de Heredia','Rioja','T','Tempranillo, Garnacha'],
 ['Imperial','CVNE','Rioja','T','Tempranillo, Graciano, Mazuelo'],
 ['Viña Real','CVNE','Rioja','T','Tempranillo, Garnacha, Graciano'],
 ['Cune','CVNE','Rioja','T','Tempranillo'],
 ['Monopole','CVNE','Rioja','B','Viura'],
 ['Contino','Viñedos del Contino','Rioja','T','Tempranillo, Graciano'],
 ['Muga','Bodegas Muga','Rioja','T','Tempranillo, Garnacha, Mazuelo, Graciano'],
 ['Prado Enea','Bodegas Muga','Rioja','T','Tempranillo, Garnacha'],
 ['Torre Muga','Bodegas Muga','Rioja','T','Tempranillo, Mazuelo, Graciano'],
 ['Marqués de Cáceres','Marqués de Cáceres','Rioja','T','Tempranillo'],
 ['Faustino I','Bodegas Faustino','Rioja','T','Tempranillo, Graciano, Mazuelo'],
 ['Campo Viejo','Campo Viejo','Rioja','T','Tempranillo'],
 ['Coto de Imaz','El Coto de Rioja','Rioja','T','Tempranillo'],
 ['Ramón Bilbao','Bodegas Ramón Bilbao','Rioja','T','Tempranillo'],
 ['Beronia','Bodegas Beronia','Rioja','T','Tempranillo'],
 ['Remelluri','Remelluri','Rioja','T','Tempranillo, Garnacha'],
 ['Roda','Bodegas Roda','Rioja','T','Tempranillo, Graciano'],
 ['Cirsion','Bodegas Roda','Rioja','T','Tempranillo'],
 ['Sierra Cantabria','Sierra Cantabria','Rioja','T','Tempranillo'],
 ['Finca Allende','Finca Allende','Rioja','T','Tempranillo'],
 ['Contador','Bodega Contador','Rioja','T','Tempranillo'],
 ['Viña Pomal','Bodegas Bilbaínas','Rioja','T','Tempranillo'],
 ['Viña Zaco','Bodegas Bilbaínas','Rioja','T','Tempranillo'],
 ['Culmen','Bodegas Lan','Rioja','T','Tempranillo, Graciano'],
 ['Luis Cañas','Luis Cañas','Rioja','T','Tempranillo'],
 ['Glorioso','Bodegas Palacio','Rioja','T','Tempranillo'],
 ['Azpilicueta','Bodegas Azpilicueta','Rioja','T','Tempranillo'],
 ['Montecillo','Bodegas Montecillo','Rioja','T','Tempranillo'],
 ['Bordón','Bodegas Franco-Españolas','Rioja','T','Tempranillo, Garnacha'],
 ['Diamante','Bodegas Franco-Españolas','Rioja','B','Viura, Malvasía'],
 ['Ysios','Bodegas Ysios','Rioja','T','Tempranillo'],
 ['Baigorri','Bodegas Baigorri','Rioja','T','Tempranillo'],
 ['Izadi','Bodegas Izadi','Rioja','T','Tempranillo'],
 ['Macán','Bodegas Benjamin de Rothschild & Vega Sicilia','Rioja','T','Tempranillo'],
 ['Marqués de Vargas','Marqués de Vargas','Rioja','T','Tempranillo'],
 // Ribera del Duero
 ['Vega Sicilia Único','Vega Sicilia','Ribera del Duero','T','Tinto Fino, Cabernet Sauvignon'],
 ['Valbuena 5º','Vega Sicilia','Ribera del Duero','T','Tinto Fino, Merlot'],
 ['Alión','Bodegas Alión','Ribera del Duero','T','Tinto Fino'],
 ['Pesquera','Tinto Pesquera','Ribera del Duero','T','Tinto Fino'],
 ['Condado de Haza','Condado de Haza','Ribera del Duero','T','Tinto Fino'],
 ['Pago de Carraovejas','Pago de Carraovejas','Ribera del Duero','T','Tinto Fino, Cabernet Sauvignon, Merlot'],
 ['Cuesta de las Liebres','Pago de Carraovejas','Ribera del Duero','T','Tinto Fino'],
 ['Emilio Moro','Bodegas Emilio Moro','Ribera del Duero','T','Tinto Fino'],
 ['Malleolus','Bodegas Emilio Moro','Ribera del Duero','T','Tinto Fino'],
 ['Protos','Bodegas Protos','Ribera del Duero','T','Tinto Fino'],
 ['Pingus','Dominio de Pingus','Ribera del Duero','T','Tinto Fino'],
 ['Flor de Pingus','Dominio de Pingus','Ribera del Duero','T','Tinto Fino'],
 ['Aalto','Bodegas Aalto','Ribera del Duero','T','Tinto Fino'],
 ['Pago de los Capellanes','Pago de los Capellanes','Ribera del Duero','T','Tinto Fino'],
 ['Arzuaga','Arzuaga Navarro','Ribera del Duero','T','Tinto Fino'],
 ['Matarromera','Bodega Matarromera','Ribera del Duero','T','Tinto Fino'],
 ['Hacienda Monasterio','Hacienda Monasterio','Ribera del Duero','T','Tinto Fino, Cabernet Sauvignon, Merlot'],
 ['Dominio de Atauta','Dominio de Atauta','Ribera del Duero','T','Tinto Fino'],
 ['Valduero','Bodegas Valduero','Ribera del Duero','T','Tinto Fino'],
 ['Viña Pedrosa','Pérez Pascuas','Ribera del Duero','T','Tinto Fino'],
 ['Carmelo Rodero','Bodegas Carmelo Rodero','Ribera del Duero','T','Tinto Fino'],
 ['Finca Villacreces','Finca Villacreces','Ribera del Duero','T','Tinto Fino'],
 ['Pruno','Finca Villacreces','Ribera del Duero','T','Tinto Fino'],
 ['Legaris','Legaris','Ribera del Duero','T','Tinto Fino'],
 ['Portia','Bodegas Portia','Ribera del Duero','T','Tinto Fino'],
 ['Torremilanos','Finca Torremilanos','Ribera del Duero','T','Tinto Fino'],
 ['Áster','Áster','Ribera del Duero','T','Tinto Fino'],
 ['Viña Sastre','Hermanos Sastre','Ribera del Duero','T','Tinto Fino'],
 ['PradoRey','Real Sitio de Ventosilla','Ribera del Duero','T','Tinto Fino'],
 ['Mauro','Bodegas Mauro','Castilla y León','T','Tempranillo, Syrah'],
 ['Abadía Retuerta Selección Especial','Abadía Retuerta','Abadía Retuerta','T','Tempranillo, Cabernet Sauvignon, Syrah'],
 // Toro y otras de Castilla y León
 ['Numanthia','Bodega Numanthia','Toro','T','Tinta de Toro'],
 ['Termanthia','Bodega Numanthia','Toro','T','Tinta de Toro'],
 ['Pintia','Bodegas Pintia','Toro','T','Tinta de Toro'],
 ['San Román','Bodegas y Viñedos Maurodos','Toro','T','Tinta de Toro'],
 ['Prima','Bodegas y Viñedos Maurodos','Toro','T','Tinta de Toro, Garnacha'],
 ['Gran Colegiata','Bodegas Fariña','Toro','T','Tinta de Toro'],
 ['Matsu','Bodegas Matsu','Toro','T','Tinta de Toro'],
 ['Teso La Monja','Teso La Monja','Toro','T','Tinta de Toro'],
 ['Elías Mora','Elías Mora','Toro','T','Tinta de Toro'],
 ['José Pariente','Bodegas José Pariente','Rueda','B','Verdejo'],
 ['Naia','Bodegas Naia','Rueda','B','Verdejo'],
 ['Cuatro Rayas','Bodegas Cuatro Rayas','Rueda','B','Verdejo'],
 ['Palacio de Bornos','Palacio de Bornos','Rueda','B','Verdejo'],
 ['Menade','Bodega Menade','Rueda','B','Verdejo'],
 ['Shaya','Bodegas Shaya','Rueda','B','Verdejo'],
 ['Finca Montepedroso','Familia Martínez Bujanda','Rueda','B','Verdejo'],
 ['Oro de Castilla','Hermanos del Villar','Rueda','B','Verdejo'],
 ['Pétalos','Descendientes de J. Palacios','Bierzo','T','Mencía'],
 ['Corullón','Descendientes de J. Palacios','Bierzo','T','Mencía'],
 ['La Faraona','Descendientes de J. Palacios','Bierzo','T','Mencía'],
 ['Ultreia','Raúl Pérez','Bierzo','T','Mencía'],
 ['Dominio de Tares','Dominio de Tares','Bierzo','T','Mencía'],
 ['Tilenus','Bodegas Estefanía','Bierzo','T','Mencía'],
 ['Pittacum','Bodegas Pittacum','Bierzo','T','Mencía'],
 // Galicia
 ['Pazo de Señoráns','Pazo de Señoráns','Rías Baixas','B','Albariño'],
 ['Martín Códax','Martín Códax','Rías Baixas','B','Albariño'],
 ['Terras Gauda','Terras Gauda','Rías Baixas','B','Albariño, Loureira, Caíño Blanco'],
 ['Mar de Frades','Mar de Frades','Rías Baixas','B','Albariño'],
 ['Pazo de Barrantes','Pazo de Barrantes','Rías Baixas','B','Albariño'],
 ['Granbazán','Agro de Bazán','Rías Baixas','B','Albariño'],
 ['Paco & Lola','Paco & Lola','Rías Baixas','B','Albariño'],
 ['Santiago Ruiz','Santiago Ruiz','Rías Baixas','B','Albariño, Loureira, Treixadura'],
 ['Zárate','Bodegas Zárate','Rías Baixas','B','Albariño'],
 ['Do Ferreiro','Do Ferreiro','Rías Baixas','B','Albariño'],
 ['Lagar de Cervera','Lagar de Cervera','Rías Baixas','B','Albariño'],
 ['Condes de Albarei','Condes de Albarei','Rías Baixas','B','Albariño'],
 ['Fillaboa','Fillaboa','Rías Baixas','B','Albariño'],
 ['Pazo San Mauro','Pazo San Mauro','Rías Baixas','B','Albariño'],
 ['As Sortes','Rafael Palacios','Valdeorras','B','Godello'],
 ['Louro do Bolo','Rafael Palacios','Valdeorras','B','Godello'],
 ['Godeval','Bodegas Godeval','Valdeorras','B','Godello'],
 ['Gaba do Xil','Telmo Rodríguez','Valdeorras','B','Godello'],
 ['Guímaro','Adega Guímaro','Ribeira Sacra','T','Mencía'],
 ['Regina Viarum','Regina Viarum','Ribeira Sacra','T','Mencía'],
 ['Algueira','Adega Algueira','Ribeira Sacra','T','Mencía'],
 ['Viña Meín','Viña Meín','Ribeiro','B','Treixadura, Godello, Loureira'],
 ['Emilio Rojo','Emilio Rojo','Ribeiro','B','Treixadura, Lado, Loureira'],
 ['Coto de Gomariz','Coto de Gomariz','Ribeiro','B','Treixadura, Godello'],
 // Cataluña
 ["L'Ermita",'Álvaro Palacios','Priorat','T','Garnacha'],
 ['Finca Dofí','Álvaro Palacios','Priorat','T','Garnacha'],
 ['Les Terrasses','Álvaro Palacios','Priorat','T','Garnacha, Cariñena'],
 ['Camins del Priorat','Álvaro Palacios','Priorat','T','Garnacha, Cariñena'],
 ['Clos Mogador','Clos Mogador','Priorat','T','Garnacha, Cariñena, Cabernet Sauvignon, Syrah'],
 ['Clos Erasmus','Clos i Terrasses','Priorat','T','Garnacha'],
 ['Clos Martinet','Mas Martinet','Priorat','T','Garnacha, Cariñena'],
 ["Clos de l'Obac",'Costers del Siurana','Priorat','T','Garnacha, Cariñena, Cabernet Sauvignon'],
 ['Mas Doix','Mas Doix','Priorat','T','Garnacha, Cariñena'],
 ['Salanques','Mas Doix','Priorat','T','Garnacha, Cariñena'],
 ['Scala Dei','Cellers de Scala Dei','Priorat','T','Garnacha'],
 ['Ferrer Bobet','Ferrer Bobet','Priorat','T','Cariñena, Garnacha'],
 ['Salmos','Familia Torres','Priorat','T','Cariñena, Garnacha, Syrah'],
 ['Laurona','Celler Laurona','Montsant','T','Garnacha, Cariñena'],
 ['Acústic','Acústic Celler','Montsant','T','Garnacha, Cariñena'],
 ['Mas Collet','Celler de Capçanes','Montsant','T','Garnacha, Cariñena'],
 ['Sangre de Toro','Familia Torres','Catalunya','T','Garnacha, Cariñena'],
 ['Viña Sol','Familia Torres','Catalunya','B','Parellada, Garnacha Blanca'],
 ['Viña Esmeralda','Familia Torres','Catalunya','B','Moscatel, Gewürztraminer'],
 ['Gran Coronas','Familia Torres','Penedès','T','Cabernet Sauvignon, Tempranillo'],
 ['Mas La Plana','Familia Torres','Penedès','T','Cabernet Sauvignon'],
 ['Milmanda','Familia Torres','Conca de Barberà','B','Chardonnay'],
 ['Grans Muralles','Familia Torres','Conca de Barberà','T','Garnacha, Cariñena, Monastrell'],
 ['Jean Leon','Jean Leon','Penedès','T','Cabernet Sauvignon, Merlot'],
 ['Raimat','Raimat','Costers del Segre','T','Tempranillo, Cabernet Sauvignon'],
 ['Marqués de Alella','Parxet','Alella','B','Pansa Blanca'],
 ['5 Fincas','Castillo Perelada','Empordà','T','Garnacha, Merlot, Cabernet Sauvignon'],
 // Cava y espumosos
 ['Reserva de la Familia','Juvé & Camps','Cava','E','Macabeo, Xarel·lo, Parellada'],
 ['Gran Juvé & Camps','Juvé & Camps','Cava','E','Xarel·lo, Chardonnay, Macabeo, Parellada'],
 ['Anna de Codorníu','Codorníu','Cava','E','Chardonnay, Parellada, Macabeo, Xarel·lo'],
 ['Cordón Negro','Freixenet','Cava','E','Macabeo, Xarel·lo, Parellada'],
 ['Carta Nevada','Freixenet','Cava','E','Macabeo, Xarel·lo, Parellada'],
 ['Segura Viudas','Segura Viudas','Cava','E','Macabeo, Parellada, Xarel·lo'],
 ['Kripta','Agustí Torelló Mata','Cava','E','Macabeo, Xarel·lo, Parellada'],
 ['Castillo Perelada Cava','Castillo Perelada','Cava','E','Macabeo, Xarel·lo, Parellada'],
 ['III Lustros','Gramona','Corpinnat','E','Xarel·lo, Macabeo'],
 ['Recaredo','Recaredo','Corpinnat','E','Xarel·lo, Macabeo'],
 // Navarra y Aragón
 ['Colección 125','Bodegas Chivite','Navarra','B','Chardonnay'],
 ['Gran Feudo','Bodegas Chivite','Navarra','R','Garnacha'],
 ['Príncipe de Viana','Príncipe de Viana','Navarra','T','Tempranillo, Garnacha'],
 ['Señorío de Sarría','Señorío de Sarría','Navarra','T','Tempranillo, Garnacha'],
 ['Inurrieta','Bodega Inurrieta','Navarra','T','Garnacha, Tempranillo'],
 ['Castillo de Monjardín','Castillo de Monjardín','Navarra','B','Chardonnay'],
 ['Tres Picos','Bodegas Borsao','Campo de Borja','T','Garnacha'],
 ['Borsao','Bodegas Borsao','Campo de Borja','T','Garnacha'],
 ['Atteca','Bodegas Ateca','Calatayud','T','Garnacha'],
 ['Enate','Enate','Somontano','T','Cabernet Sauvignon, Merlot'],
 ['Viñas del Vero','Viñas del Vero','Somontano','T','Cabernet Sauvignon, Merlot'],
 ['Blecua','Viñas del Vero','Somontano','T','Cabernet Sauvignon, Merlot, Garnacha'],
 ['Pirineos','Bodega Pirineos','Somontano','T','Moristel, Tempranillo'],
 // Levante
 ['Juan Gil','Bodegas Juan Gil','Jumilla','T','Monastrell'],
 ['Casa Castillo','Casa Castillo','Jumilla','T','Monastrell'],
 ['El Nido','Bodegas El Nido','Jumilla','T','Cabernet Sauvignon, Monastrell'],
 ['Clio','Bodegas El Nido','Jumilla','T','Monastrell, Cabernet Sauvignon'],
 ['Luzón','Bodegas Luzón','Jumilla','T','Monastrell'],
 ['Castaño','Bodegas Castaño','Yecla','T','Monastrell'],
 ['Enrique Mendoza','Enrique Mendoza','Alicante','T','Monastrell, Cabernet Sauvignon'],
 ['El Sequé','Bodegas El Sequé','Alicante','T','Monastrell'],
 ['Finca Terrerazo','Mustiguillo','El Terrerazo','T','Bobal'],
 ['Quincha Corral','Mustiguillo','El Terrerazo','T','Bobal'],
 ['Pasión de Bobal','Bodegas Sierra Norte','Utiel-Requena','T','Bobal'],
 ['Hoya de Cadenas','Vicente Gandía','Utiel-Requena','T','Tempranillo'],
 // Castilla-La Mancha, Madrid y Extremadura
 ['Marqués de Griñón','Dominio de Valdepusa','Dominio de Valdepusa','T','Cabernet Sauvignon, Syrah, Petit Verdot'],
 ['Finca Élez','Manuel Manzaneque','Finca Élez','T','Cabernet Sauvignon, Tempranillo, Merlot'],
 ['Viña Albali','Félix Solís','Valdepeñas','T','Tempranillo'],
 ['Señorío de los Llanos','Los Llanos','Valdepeñas','T','Tempranillo'],
 ['Pago de Vallegarcía','Pago de Vallegarcía','Vallegarcía','T','Syrah'],
 ['Dehesa del Carrizal','Dehesa del Carrizal','Dehesa del Carrizal','T','Cabernet Sauvignon, Syrah'],
 ['Ercavio','Más Que Vinos','Castilla','T','Tempranillo'],
 ['Habla','Bodegas Habla','Extremadura','T','Syrah, Cabernet Sauvignon'],
 ['Jeromín','Viñedos y Bodegas Jeromín','Vinos de Madrid','T','Tempranillo, Garnacha'],
 ['Bernabeleva','Bernabeleva','Vinos de Madrid','T','Garnacha'],
 // Andalucía: generosos y dulces
 ['Tío Pepe','González Byass','Jerez-Xérès-Sherry','G','Palomino'],
 ['Viña AB','González Byass','Jerez-Xérès-Sherry','G','Palomino'],
 ['Matusalem','González Byass','Jerez-Xérès-Sherry','G','Palomino, Pedro Ximénez'],
 ['Apóstoles','González Byass','Jerez-Xérès-Sherry','G','Palomino, Pedro Ximénez'],
 ['Noé','González Byass','Jerez-Xérès-Sherry','D','Pedro Ximénez'],
 ['La Ina','Lustau','Jerez-Xérès-Sherry','G','Palomino'],
 ['Papirusa','Lustau','Manzanilla-Sanlúcar de Barrameda','G','Palomino'],
 ['Inocente','Valdespino','Jerez-Xérès-Sherry','G','Palomino'],
 ['Fino Quinta','Osborne','Jerez-Xérès-Sherry','G','Palomino'],
 ['Coquinero','Osborne','Jerez-Xérès-Sherry','G','Palomino'],
 ['Bristol Cream','Harveys','Jerez-Xérès-Sherry','G','Palomino, Pedro Ximénez'],
 ['La Guita','Hijos de Rainera Pérez Marín','Manzanilla-Sanlúcar de Barrameda','G','Palomino'],
 ['La Gitana','Bodegas Hidalgo-La Gitana','Manzanilla-Sanlúcar de Barrameda','G','Palomino'],
 ['Solear','Barbadillo','Manzanilla-Sanlúcar de Barrameda','G','Palomino'],
 ['Don PX','Toro Albalá','Montilla-Moriles','D','Pedro Ximénez'],
 ['Fino C.B.','Alvear','Montilla-Moriles','G','Pedro Ximénez'],
 ['Gran Barquero','Pérez Barquero','Montilla-Moriles','G','Pedro Ximénez'],
 ['Molino Real','Telmo Rodríguez','Sierras de Málaga','D','Moscatel'],
 // Canarias, Baleares y País Vasco
 ['El Grifo','Bodegas El Grifo','Lanzarote','B','Malvasía Volcánica'],
 ['Suertes del Marqués','Suertes del Marqués','Valle de la Orotava','T','Listán Negro'],
 ['José L. Ferrer','José L. Ferrer','Binissalem','T','Manto Negro, Callet'],
 ['Ànima Negra','Ànima Negra','Mallorca','T','Callet, Manto Negro'],
 ['Txomin Etxaniz','Txomin Etxaniz','Getariako Txakolina','B','Hondarrabi Zuri'],
 ['Ameztoi','Ameztoi','Getariako Txakolina','B','Hondarrabi Zuri'],
 ['Itsasmendi','Itsasmendi','Bizkaiko Txakolina','B','Hondarrabi Zuri'],
 ['Gorka Izagirre','Gorka Izagirre','Bizkaiko Txakolina','B','Hondarrabi Zuri'],
 // Otros países
 ['Dom Pérignon','Moët & Chandon','Champagne','E','Chardonnay, Pinot Noir'],
 ['Moët Impérial','Moët & Chandon','Champagne','E','Pinot Noir, Chardonnay'],
 ['Veuve Clicquot','Veuve Clicquot','Champagne','E','Pinot Noir, Chardonnay'],
 ['Bollinger Special Cuvée','Bollinger','Champagne','E','Pinot Noir, Chardonnay'],
 ['Krug Grande Cuvée','Krug','Champagne','E','Pinot Noir, Chardonnay'],
 ['Cristal','Louis Roederer','Champagne','E','Pinot Noir, Chardonnay'],
 ['Ruinart Blanc de Blancs','Ruinart','Champagne','E','Chardonnay'],
 ['Taittinger Brut Réserve','Taittinger','Champagne','E','Chardonnay, Pinot Noir'],
 ['Château Margaux','Château Margaux','Médoc','T','Cabernet Sauvignon, Merlot'],
 ['Château Lafite Rothschild','Château Lafite Rothschild','Médoc','T','Cabernet Sauvignon, Merlot'],
 ['Château Latour','Château Latour','Médoc','T','Cabernet Sauvignon, Merlot'],
 ['Château Mouton Rothschild','Château Mouton Rothschild','Médoc','T','Cabernet Sauvignon, Merlot'],
 ['Château Haut-Brion','Château Haut-Brion','Burdeos','T','Merlot, Cabernet Sauvignon'],
 ['Petrus','Petrus','Saint-Émilion','T','Merlot'],
 ['Château Cheval Blanc','Château Cheval Blanc','Saint-Émilion','T','Cabernet Franc, Merlot'],
 ["Château d'Yquem","Château d'Yquem",'Sauternes','D','Sémillon, Sauvignon Blanc'],
 ['Romanée-Conti','Domaine de la Romanée-Conti','Borgoña','T','Pinot Noir'],
 ['Tignanello','Antinori','Toscana','T','Sangiovese, Cabernet Sauvignon'],
 ['Sassicaia','Tenuta San Guido','Bolgheri','T','Cabernet Sauvignon, Cabernet Franc'],
 ['Ornellaia','Tenuta dell\'Ornellaia','Bolgheri','T','Cabernet Sauvignon, Merlot'],
 ['Barbaresco Gaja','Gaja','Piamonte','T','Nebbiolo'],
 ['Biondi-Santi','Biondi-Santi','Toscana','T','Sangiovese'],
 ['Costasera Amarone','Masi','Véneto','T','Corvina, Rondinella, Molinara'],
 ['Barca Velha','Casa Ferreirinha','Duero (Douro)','T','Touriga Nacional, Touriga Franca'],
 ["Taylor's Vintage Port","Taylor's",'Oporto','D','Touriga Nacional, Touriga Franca'],
 ["Graham's","Graham's",'Oporto','D','Touriga Nacional, Touriga Franca'],
 ['Opus One','Opus One','Napa Valley','T','Cabernet Sauvignon'],
 ['Catena Zapata','Catena Zapata','Mendoza','T','Malbec'],
 ['Almaviva','Almaviva','Valle del Maipo','T','Cabernet Sauvignon, Carménère'],
 ['Grange','Penfolds','Barossa Valley','T','Shiraz'],
 ['Cloudy Bay','Cloudy Bay','Marlborough','B','Sauvignon Blanc']
];

/* ---------- Aceite ----------
   [nombre, DOP/IGP, comunidad, variedades principales, nota, alias] */
C.oilDO=[
 ['Aceite de Lucena','DOP','Andalucía','Hojiblanca','Sur de Córdoba.','Lucena'],
 ['Antequera','DOP','Andalucía','Hojiblanca','Málaga y Córdoba.',''],
 ['Baena','DOP','Andalucía','Picudo, Hojiblanca, Picual, Lechín','Una de las más antiguas y conocidas, en Córdoba.',''],
 ['Estepa','DOP','Andalucía','Hojiblanca, Arbequina, Manzanilla','Sevilla y Córdoba.',''],
 ['Montes de Granada','DOP','Andalucía','Picual, Lucio, Loaime','Norte de Granada.',''],
 ['Montoro-Adamuz','DOP','Andalucía','Nevadillo Negro, Picual','Sierra Morena cordobesa.',''],
 ['Poniente de Granada','DOP','Andalucía','Picual, Hojiblanca, Lucio','Oeste de Granada.',''],
 ['Priego de Córdoba','DOP','Andalucía','Picudo, Hojiblanca, Picual','Subbética cordobesa; muy premiada.','Priego'],
 ['Sierra de Cádiz','DOP','Andalucía','Lechín, Manzanilla, Hojiblanca','Sierra de Cádiz y norte de Málaga.',''],
 ['Sierra de Cazorla','DOP','Andalucía','Picual, Royal','Jaén.','Cazorla'],
 ['Sierra de Segura','DOP','Andalucía','Picual','Jaén.','Segura'],
 ['Sierra Mágina','DOP','Andalucía','Picual','Jaén.','Mágina'],
 ['Aceite de Jaén','IGP','Andalucía','Picual','Toda la provincia de Jaén, la mayor productora del mundo.','Jaén'],
 ['Aceite del Bajo Aragón','DOP','Aragón','Empeltre, Arbequina','Teruel y Zaragoza.','Bajo Aragón'],
 ['Aceite del Somontano','DOP','Aragón','Alquezrana, Verdeña, Arbequina','Huesca; registrada en 2025.','Somontano'],
 ['Aceite Sierra del Moncayo','DOP','Aragón','Empeltre, Arbequina','Zaragoza.','Sierra del Moncayo|Moncayo'],
 ['Aceite de Mallorca','DOP','Islas Baleares','Mallorquina, Arbequina, Picual','También Oli de Mallorca.','Oli de Mallorca|Aceite mallorquín|Mallorca'],
 ['Aceite de Ibiza','IGP','Islas Baleares','','También Oli d\'Eivissa.',"Oli d'Eivissa|Ibiza"],
 ['Aceite de Menorca','IGP','Islas Baleares','','También Oli de Menorca; registrada en 2025.','Oli de Menorca|Menorca'],
 ['Aceite Campo de Calatrava','DOP','Castilla-La Mancha','Cornicabra, Picual','Ciudad Real.','Campo de Calatrava'],
 ['Aceite Campo de Montiel','DOP','Castilla-La Mancha','Cornicabra, Picual','Ciudad Real y Albacete.','Campo de Montiel'],
 ['Aceite de La Alcarria','DOP','Castilla-La Mancha','Castellana','Guadalajara y Cuenca.','La Alcarria|Alcarria'],
 ['Montes de Toledo','DOP','Castilla-La Mancha','Cornicabra','Toledo y Ciudad Real.',''],
 ['Aceite de Terra Alta','DOP','Cataluña','Empeltre, Arbequina','También Oli de Terra Alta.','Oli de Terra Alta|Terra Alta'],
 ['Aceite del Baix Ebre-Montsià','DOP','Cataluña','Morruda, Sevillenca, Farga','También Oli del Baix Ebre-Montsià.','Baix Ebre-Montsià|Oli del Baix Ebre-Montsià'],
 ['Les Garrigues','DOP','Cataluña','Arbequina','Lleida.','Garrigues'],
 ["Oli de l'Empordà",'DOP','Cataluña','Argudell, Arbequina','Girona.',"Aceite de L'Empordà|Empordà"],
 ['Siurana','DOP','Cataluña','Arbequina','Tarragona.',''],
 ['Aceite Monterrubio','DOP','Extremadura','Cornezuelo, Picual','Badajoz.','Monterrubio'],
 ['Aceite Villuercas Ibores Jara','DOP','Extremadura','Manzanilla Cacereña','Cáceres.','Villuercas Ibores Jara'],
 ['Gata-Hurdes','DOP','Extremadura','Manzanilla Cacereña','Norte de Cáceres.',''],
 ['Aceite de la Rioja','DOP','La Rioja','Redondilla, Arbequina','',''],
 ['Aceite de Madrid','DOP','Comunidad de Madrid','Cornicabra, Manzanilla, Carrasqueña','',''],
 ['Aceite de Navarra','DOP','Navarra','Arróniz, Arbequina','',''],
 ['Aceite de las Sierras Espadán y Calderona','DOP','Comunidad Valenciana','Serrana de Espadán, Villalonga, Canetera','Castellón y Valencia; registrada en julio de 2026.','Espadán|Sierra de Espadán'],
 ['Aceite Valle del Tiétar','DOP','Castilla y León','Manzanilla, Cornatilla, Carrasqueña','Sur de Ávila, al pie de Gredos; registrada en septiembre de 2026.','Valle del Tiétar|Tiétar']
];

/* Variedades de aceituna: [nombre, nota] */
C.olives=[
 ['Picual','La más cultivada del mundo; Jaén. Intensa, amarga y picante, muy estable.'],
 ['Hojiblanca','Córdoba, Málaga y Sevilla. Afrutado, ligero amargor.'],
 ['Arbequina','Cataluña y todo el mundo. Suave y afrutado, poco amargo.'],
 ['Cornicabra','Toledo y Ciudad Real. Afrutado, amargo y picante.'],
 ['Picudo','Córdoba (Baena, Priego). Dulce y aromático.'],
 ['Empeltre','Aragón y Baleares. Suave y dulce.'],
 ['Manzanilla Cacereña','Extremadura. Afrutado verde, también de mesa.'],
 ['Manzanilla de Sevilla','Sevilla. Sobre todo de mesa.'],
 ['Lechín','Sevilla y Córdoba.'],
 ['Verdial','Málaga, Huelva y Badajoz.'],
 ['Royal','Sierra de Cazorla (Jaén).'],
 ['Arbosana','Origen catalán; olivar en seto.'],
 ['Koroneiki','Origen griego; olivar en seto.'],
 ['Farga','Antigua variedad de Castellón y Tarragona.'],
 ['Morruda','Baix Ebre-Montsià.'],
 ['Sevillenca','Baix Ebre-Montsià.'],
 ['Blanqueta','Alicante y Valencia.'],
 ['Villalonga','Valencia.'],
 ['Serrana de Espadán','Castellón.'],
 ['Arróniz','Navarra.'],
 ['Redondilla','La Rioja.'],
 ['Castellana','La Alcarria (Guadalajara).'],
 ['Carrasqueña','Madrid, Ávila y Extremadura.'],
 ['Cornezuelo','Extremadura.'],
 ['Mallorquina','Mallorca.'],
 ['Argudell','Empordà.'],
 ['Nevadillo Negro','Córdoba y Jaén.'],
 ['Gordal','Sevilla; sobre todo de mesa.'],
 ['Lucio','Granada.'],
 ['Frantoio','Origen italiano (Toscana).']
];

/* Aceites conocidos: [nombre, marca o almazara, origen o DOP, variedad] */
C.oils=[
 ['Reserva Familiar','Castillo de Canena','Jaén','Picual'],
 ['Castillo de Canena Arbequina','Castillo de Canena','Jaén','Arbequina'],
 ['Oro Bailén Reserva Familiar','Oro Bailén','Jaén','Picual'],
 ['Melgarejo Premium','Aceites Melgarejo','Jaén','Picual'],
 ['Castillo de Tabernas','Castillo de Tabernas','Almería','Hojiblanca, Arbequina, Picual'],
 ['Oro del Desierto','Oro del Desierto','Almería','Picual, Arbequina, Hojiblanca'],
 ['Oleoestepa Selección','Oleoestepa','Estepa','Hojiblanca, Arbequina'],
 ['Núñez de Prado','Núñez de Prado','Baena','Picudo, Hojiblanca, Picual'],
 ['Rincón de la Subbética','Almazaras de la Subbética','Priego de Córdoba','Hojiblanca'],
 ['Venta del Barón','Muela-Olives','Priego de Córdoba','Picudo, Hojiblanca, Picual'],
 ['Marqués de Valdueza','Marqués de Valdueza','Extremadura','Arbequina, Picual, Hojiblanca, Morisca'],
 ['Pago Baldíos San Carlos','Pago Baldíos San Carlos','Extremadura','Picual, Arbequina'],
 ['Dehesa El Molinillo','Dehesa El Molinillo','Ciudad Real','Picual, Arbequina'],
 ['Casas de Hualdo','Casas de Hualdo','Toledo','Cornicabra, Picual, Arbequina'],
 ["L'Estornell",'Veá','Lleida','Arbequina'],
 ['Aubocassa','Aubocassa','Mallorca','Arbequina'],
 ['Borges','Borges','Lleida',''],
 ['Carbonell','Deoleo','',''],
 ['Koipe','Deoleo','',''],
 ['La Española','Acesur','',''],
 ['Coosur','Acesur','',''],
 ['Hojiblanca','Dcoop','','Hojiblanca'],
 ['Ybarra','Ybarra','',''],
 ['Maeva','Maeva','Granada',''],
 ['Hacendado','Mercadona','','']
];

/* ---------- Botellas y tapones ---------- */
// Tamaños: Directiva 2007/45/CE (cantidades nominales de vino en la UE) y nombres de la Champagne (Comité Champagne).
C.formats=[
 [100,'10 cl',''],
 [187,'18,7 cl','Tamaño legal en la UE para vino tranquilo.'],
 [200,'20 cl','En la Champagne, «quart».'],
 [250,'25 cl',''],
 [375,'37,5 cl · media botella','En la Champagne, «demie».'],
 [500,'50 cl',''],
 [620,'62 cl · clavelin','Botella reservada al vin jaune del Jura (Arbois, L\'Etoile, Château-Chalon, Côtes du Jura).'],
 [750,'75 cl · botella','La botella estándar.'],
 [1000,'1 litro',''],
 [1500,'1,5 L · magnum','Dos botellas.'],
 [3000,'3 L · jeroboam','Nombre de la Champagne.'],
 [4500,'4,5 L · rehoboam','Nombre de la Champagne.'],
 [6000,'6 L · matusalén','Nombre de la Champagne (mathusalem).'],
 [9000,'9 L · salmanazar','Nombre de la Champagne.'],
 [12000,'12 L · baltasar','Nombre de la Champagne (balthazar).'],
 [15000,'15 L · nabucodonosor','Nombre de la Champagne (nabuchodonosor).'],
 [18000,'18 L · salomón','Nombre de la Champagne (salomon).'],
 [26250,'26,25 L · souverain','Nombre de la Champagne.'],
 [27000,'27 L · primat','Nombre de la Champagne.'],
 [30000,'30 L · melchisédech','Nombre de la Champagne (también midas).']
];
C.formatsEU={tranquilo:[100,187,250,375,500,750,1000,1500],espumoso:[125,200,375,750,1500]};
C.oilFormats=[[250,'250 ml'],[500,'500 ml'],[750,'750 ml'],[1000,'1 litro'],[2000,'2 litros'],[3000,'3 litros'],[5000,'5 litros']];
// Tapones: Institut Català del Suro (ICSURO), «Productos corcheros en usos enológicos» (2014).
C.closures=[
 ['natural','Corcho natural','Una pieza de corcho natural. Para vinos tranquilos de gama alta, como reservas y grandes reservas.'],
 ['colmatado','Corcho natural colmatado','Corcho natural con los poros rellenos. Para vinos tranquilos jóvenes o de consumo en el año.'],
 ['aglomerado','Corcho aglomerado','Hecho con granulado de corcho. Para vinos jóvenes o de consumo rápido.'],
 ['tecnico','Corcho técnico (1+1)','Cuerpo aglomerado con discos de corcho natural en los extremos. Para vinos tranquilos o de aguja.'],
 ['espumoso','Tapón de cava o champán','Cuerpo aglomerado con discos de corcho natural. Para vinos espumosos.'],
 ['sintetico','Sintético',''],
 ['rosca','Rosca',''],
 ['vidrio','Vidrio',''],
 ['corona','Chapa (corona)','']
];
// Formas: Vinetur (bordelesa, borgoña, Rin, jerezana), Comité Champagne (espumoso) y Reglamento Delegado (UE) 2019/33, anexo VII (botellas reservadas).
C.shapes=[
 ['Bordelesa','Cilíndrica, con hombros marcados y fondo cóncavo. Toma el nombre de Burdeos. Para tintos y blancos.','Vinetur'],
 ['Borgoña','Cilíndrica, ancha y de hombros caídos. Tradicional para tintos.','Vinetur'],
 ['Rin','Alta y estilizada, casi sin hombros y de cuello largo. Para algunos blancos y rosados.','Vinetur'],
 ['Jerezana','Vidrio oscuro, casi negro, con el gollete muy marcado. Para los vinos de Jerez y los licorosos portugueses.','Vinetur'],
 ['Espumoso','En el cava y el champán la segunda fermentación se hace dentro de la propia botella, que se usa desde el embotellado hasta la venta.','Comité Champagne'],
 ['Flûte d\'Alsace','Botella cilíndrica alta y de cuello largo. Reservada por ley a vinos franceses como Alsace, Tavel, Côtes de Provence o Jurançon.','Reglamento (UE) 2019/33'],
 ['Bocksbeutel o cantil','Panzuda y aplanada, de cuello corto. Reservada a Franken (Alemania) y a algunos vinos de Italia, Grecia y Portugal.','Reglamento (UE) 2019/33'],
 ['Clavelin','Achaparrada, de cuello corto y 62 cl. Reservada al Jura: Arbois, L\'Etoile, Château-Chalon y Côtes du Jura.','Reglamento (UE) 2019/33'],
 ['Tokaj','Recta, de cuello largo y vidrio incoloro. Reservada a los vinos de Tokaj (Hungría y Eslovaquia).','Reglamento (UE) 2019/33']
];
C.sources=[
 ['Ministerio de Agricultura, Pesca y Alimentación','Denominaciones de vino y de aceite de España (julio de 2026) y nuevas D.O.P. de aceite de 2026.','https://www.mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/'],
 ['Comisión Europea · registro eAmbrosia','Todas las D.O.P. e I.G.P. de vino y de aceite de oliva registradas en la UE (Francia, Italia, Portugal, Grecia…), incluidas las de otros países registradas allí.','https://ec.europa.eu/agriculture/eambrosia/geographical-indications-register/'],
 ['TTB · 27 CFR parte 9, vía UC Davis Library','Las 276 AVA (zonas vitícolas oficiales) de Estados Unidos.','https://github.com/UCDavisLibrary/ava'],
 ['Open Food Facts','Base de datos abierta de productos con código de barras. Licencia ODbL. Sus fichas las aportan usuarios.','https://world.openfoodfacts.org'],
 ['Comité Champagne','Tamaños y nombres de las botellas de champán.','https://champagne.education'],
 ['Directiva 2007/45/CE','Tamaños legales de botella para vino en la UE.','https://www.ttb.gov/import-export/itd/eu-standards-of-fill'],
 ['Reglamento Delegado (UE) 2019/33, anexo VII','Tipos de botella reservados por ley.','https://legislation.gov.uk/eur/2019/33/annex/VII/adopted'],
 ['Institut Català del Suro (ICSURO)','Tipos de tapón de corcho y su uso.','https://www.miteco.gob.es/content/dam/miteco/es/ceneam/grupos-de-trabajo-y-seminarios/red-espanola-reservas-biosfera/MPretel.%20Productos%20corcheros%20en%20usos%20enol%C3%B3gicos_tcm30-169914.pdf'],
 ['Vinetur','Formas clásicas de botella.','https://www.vinetur.com/es/2016010522286/los-tipos-y-formas-de-botellas-de-vino-ideales.html']
];

/* ---------- utilidades ---------- */
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/·/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
const CATL={DOCa:'D.O. Calificada',DO:'Denominación de Origen',Pago:'Vino de Pago',VC:'Vino de Calidad',IGP:'Vino de la Tierra (IGP)',DOP:'D.O.P. de aceite',IGPo:'IGP de aceite',W:'Región del mundo',AVA:'AVA · zona vitícola oficial de EE. UU.',PDO:'D.O.P. · registro de la UE',PGI:'I.G.P. · registro de la UE',PDOo:'D.O.P. de aceite · registro de la UE',PGIo:'I.G.P. de aceite · registro de la UE'};
C.CATL=CATL;
C.TYPES={T:'Tinto',B:'Blanco',R:'Rosado',E:'Espumoso',D:'Dulce',G:'Generoso'};
C.norm=norm;
// Lista única de zonas, con su id
const zones=[];
C.wineDO.forEach(([n,c,ca,g,no,al])=>zones.push({id:'w:'+n,kind:'vino',name:n,cat:c,ccaa:ca,grapes:g,note:no,alias:al?al.split('|'):[]}));
C.wineIGP.forEach(([n,ca])=>zones.push({id:'w:'+n,kind:'vino',name:n,cat:'IGP',ccaa:ca,grapes:'',note:'Vino de la Tierra.',alias:['Vino de la Tierra de '+n,'VT '+n]}));
C.world.forEach(([n,p,no,al])=>zones.push({id:'w:'+n,kind:'vino',name:n,cat:'W',ccaa:p,grapes:'',note:no,alias:al?al.split('|'):[]}));
C.oilDO.forEach(([n,c,ca,v,no,al])=>zones.push({id:'o:'+n,kind:'aceite',name:n,cat:c==='IGP'?'IGPo':'DOP',ccaa:ca,grapes:v,note:no,alias:al?al.split('|'):[]}));
zones.forEach(z=>{z.keys=[z.name,...z.alias].map(norm).filter(k=>k.length>=3)});
C.zones=zones;
C.zone=id=>zones.find(z=>z.id===id);
// Busca la zona que corresponde a un texto («D.O. Ribera del Duero», «Rioja Alavesa»…).
// Primero las claves más largas, para que «Castilla y León» no se lea como «León».
const PRI={DOCa:3,DO:3,Pago:3,VC:3,DOP:3,AVA:3,PDO:3,PDOo:3,IGP:2,IGPo:2,PGI:2,PGIo:2,W:1};
let allKeys=[];
const rebuild=()=>{const m=new Map();zones.forEach(z=>{if(z.hidden)return;z.keys.forEach(k=>{if(!m.has(k))m.set(k,[]);m.get(k).push(z)})});
  allKeys=[...m.entries()].sort((a,b)=>b[0].length-a[0].length)};rebuild();
// Añade zonas oficiales de otros países (datos/mundo.json): [nombre, país, categoría, zona, nota, alias, referencia, tipo]
C.addZones=list=>{let n=0;
  for(const [name,country,cat,area,note,al,ref,kind] of list){
    const id='m:'+cat+':'+name;if(zones.some(z=>z.id===id))continue;
    const z={id,kind:kind==='aceite'?'aceite':'vino',name,cat,ccaa:country,area:area||'',grapes:'',note:note||'',alias:al?al.split('|'):[],ref:ref||''};
    z.keys=[z.name,...z.alias].map(norm).filter(k=>k.length>=3);
    zones.push(z);n++}
  // Si una ficha general (con nombre en español) coincide con una zona oficial, se queda la oficial
  // y el nombre en español pasa a ser un alias. Primero por nombre exacto; si no, por su nombre original.
  const off=zones.filter(z=>z.cat!=='W'&&z.id.startsWith('m:'));
  const offNames=new Set(off.map(z=>norm(z.name)));
  for(const o of zones.filter(z=>z.cat==='W'&&!z.hidden)){
    const same=z=>z.kind===o.kind&&z.ccaa===o.ccaa;
    const t=off.find(z=>same(z)&&norm(z.name)===norm(o.name))||off.find(z=>same(z)&&z.keys.includes(norm(o.name)))||(o.alias[0]?(off.find(z=>same(z)&&norm(z.name)===norm(o.alias[0]))||off.find(z=>same(z)&&z.keys.includes(norm(o.alias[0])))):null);
    if(!t)continue;
    o.hidden=true;t.note=[o.note,t.note].filter(Boolean).join(' ');
    for(const a of [o.name,...o.alias]){const k=norm(a);if(k!==norm(t.name)&&!offNames.has(k)&&!t.keys.includes(k)){t.alias.push(a);t.keys.push(k)}}
  }
  rebuild();return n};
C.findZone=(text,kind)=>{
  let t=' '+norm(text)+' ';if(t.trim().length<3)return null;
  const found=[];
  for(const[k,zs]of allKeys){const ok=zs.filter(z=>!kind||z.kind===kind);if(!ok.length)continue;
    if(t.includes(' '+k+' ')){ok.forEach(z=>found.push([z,k.length]));t=t.split(' '+k+' ').join(' # ')}}
  found.sort((a,b)=>(PRI[b[0].cat]-PRI[a[0].cat])||(b[1]-a[1]));
  return found.length?found[0][0]:null;
};
// Igual, pero exigiendo que el texto sea esa zona (para el campo Región)
C.exactZone=(text,kind)=>{
  const t=norm(String(text||'').replace(/\b(d\.?\s?o\.?\s?(ca|q|p)?\.?|denominaci[oó]n de origen( calificada| protegida)?|vino de (la tierra|pago|calidad)( de)?|igp|dop|vt)\b/gi,' '));
  if(!t)return null;
  const c=zones.filter(z=>!z.hidden&&(!kind||z.kind===kind)&&z.keys.includes(t));
  c.sort((a,b)=>(PRI[b.cat]-PRI[a.cat])||((norm(b.name)===t)-(norm(a.name)===t)));
  return c[0]||null;
};
C.grapeNames=[...new Set(C.grapes.flatMap(([n,,a])=>[n,...(a?a.split('|'):[])]))];
C.oliveNames=C.olives.map(o=>o[0]);
// Vinos y aceites conocidos como fichas
const stop=new Set(['imperial','reserva','monopole','cune','muga','roda','prima','clio','naia','salmos','habla','ysios','izadi','grange','cristal','petrus','borsao','diamante','hojiblanca','hacendado','carbonell','koipe','borges','maeva','ybarra','coosur','alion','aalto','pingus','contador','matsu','solear','noe','recaredo','raimat','enate','mauro','protos','legaris','portia','pruno','ultreia','glorioso','zarate']);
const pcore=p=>norm(p).split(' ').filter(w=>!/^(bodegas?|vinedos?|y|de|del|la|las|los|el|familia|hermanos|celler|cellers|adega|vinos|hijos|s ?a|dominio|casa|grupo|r)$/.test(w)).join(' ');
C.known=[
 ...C.wines.map(([n,p,r,t,g])=>({kind:'vino',name:n,producer:p,region:r,type:C.TYPES[t],grape:g})),
 ...C.oils.map(([n,p,r,v])=>({kind:'aceite',name:n,producer:p,region:r,variety:v}))
];
C.known.forEach(k=>{k.key=norm(k.name);k.pkey=pcore(k.producer);k.weak=stop.has(k.key)||k.key.length<6});
// Para el formulario: el nombre escrito empieza por (o es) un vino conocido
C.matchName=(name,kind)=>{
  const t=norm(name);if(t.length<3)return null;let best=null;
  for(const k of C.known){if(kind&&k.kind!==kind)continue;
    if((t===k.key||t.startsWith(k.key+' '))&&(!best||k.key.length>best.key.length))best=k}
  return best;
};
// Para la etiqueta escaneada: busca un vino conocido en todo el texto
C.matchText=(text,kind)=>{
  const t=' '+norm(text)+' ';let best=null,score=0;
  for(const k of C.known){if(kind&&k.kind!==kind)continue;
    if(!t.includes(' '+k.key+' '))continue;
    const prod=k.pkey&&k.pkey.length>=3&&t.includes(' '+k.pkey+' ');
    if(k.weak&&!prod)continue;
    const s=k.key.length+(prod?20:0);if(s>score){score=s;best=k}}
  return best;
};
return C;
})();
