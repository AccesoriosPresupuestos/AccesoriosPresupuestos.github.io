// Catálogo completo extraído de la lista de precios PDF.
// Fecha de la lista: 23/10/2026.
// Total: 949 productos en 28 categorías.

const products = [
  {
    "category": "Aireador",
    "code": "18/38",
    "description": "AIREADOR 2 ALETAS XPAR",
    "brand": "TANIT",
    "price": 11861.74
  },
  {
    "category": "Aireador",
    "code": "18/39",
    "description": "AIREADOR 3 ALETAS XPAR",
    "brand": "TANIT",
    "price": 12360.0
  },
  {
    "category": "Aireador",
    "code": "18/40",
    "description": "AIREADOR 4 ALETAS XPAR",
    "brand": "TANIT",
    "price": 14842.62
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "16/F2",
    "description": "TIPO PZ BLANCO-PIVOT ZAMAK",
    "brand": "NACIONAL",
    "price": 1049.58
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "16/F3",
    "description": "TIPO PZ NEGRO-PIVOT ZAMAK",
    "brand": "NACIONAL",
    "price": 1049.58
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "DD3505N",
    "description": "H90 CIERRE CON PUENTE NEGRO",
    "brand": "DUODICO",
    "price": 1809.18
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "14/X90432",
    "description": "CIERRE PARA GUILLOTINA ECLIPSE",
    "brand": "FUMACA",
    "price": 8539.55
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "16/352",
    "description": "ALDABA PLASTICA SIN TORNILLO (BOLSA X 1000)",
    "brand": "NACIONAL",
    "price": 101.15
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "19/2653B",
    "description": "FALLEBA EMBUTIR PUÑO ARGOLLA BRONCE PLATIL",
    "brand": "NACIONAL",
    "price": 16007.11
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "19/2656B",
    "description": "FALLEBA EMBUTIR PUÑO PALANCA BRONCE PLATIL",
    "brand": "NACIONAL",
    "price": 26336.42
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "21/220103950",
    "description": "H45/7 FALLEBA PRIMA OB NEGRA/UNIDAD",
    "brand": "AXAL",
    "price": 51293.58
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "21/22042840",
    "description": "H45/8 COMPAS T1 130MIC 410/570/UNIDAD",
    "brand": "AXAL",
    "price": 58966.66
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "21/220471150",
    "description": "H45/1 FUTURA MECANISMO NEGRO/UNIDAD",
    "brand": "AXAL",
    "price": 92199.34
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "21/4000",
    "description": "H45 MECANISMO DE CIERRE O/B/UNIDAD",
    "brand": "AXAL",
    "price": 57163.02
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "21/9410",
    "description": "H45/7 FALLEBA PRIMA OB BLANCO/UNIDAD",
    "brand": "AXAL",
    "price": 56517.94
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "DD24B",
    "description": "CP20 H92 P COLOR BLANCO",
    "brand": "DUODICO",
    "price": 3235.68
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "DD24N",
    "description": "CP20 H92 P COLOR NEGRO",
    "brand": "DUODICO",
    "price": 3235.68
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "DD2510",
    "description": "CP20 H92 P COLOR BLANCO",
    "brand": "DUODICO",
    "price": 4087.44
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "DD25100",
    "description": "CP20 H92 P COLOR NEGRO",
    "brand": "DUODICO",
    "price": 4087.44
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "DD25B",
    "description": "H92 CP20 COLOR BLANCO",
    "brand": "DUODICO",
    "price": 2910.6
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "DD2811B",
    "description": "H48 FALLEBA PARA VENTANA DE ABRIR MODENA COLOR BLANCO",
    "brand": "DUODICO",
    "price": 9611.91
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "DDH48B",
    "description": "FALLEBA H48 CON KIT BLANCO",
    "brand": "DUODICO",
    "price": 8915.76
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "DDH48N",
    "description": "FALLEBA H48 CON KIT NEGRO",
    "brand": "DUODICO",
    "price": 8915.76
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "14/X92032",
    "description": "ALDABA CP7 NEGRA",
    "brand": "FUMACA",
    "price": 3178.99
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "14/X92033",
    "description": "ALDABA CP7 BLANCA",
    "brand": "FUMACA",
    "price": 3178.99
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "14/X93032",
    "description": "ALDABA CP5 NEGRO PLASTICA",
    "brand": "FUMACA",
    "price": 2010.88
  },
  {
    "category": "Aldaba Y Fallebas",
    "code": "14/X93033",
    "description": "ALDABA CP5 BLANCA PLASTICA",
    "brand": "FUMACA",
    "price": 2010.88
  },
  {
    "category": "Barrales Y Manijones",
    "code": "21/AT1",
    "description": "ANTIPANICO SIMPLE CON CERRADURA ROJO",
    "brand": "AXAL",
    "price": 207121.05
  },
  {
    "category": "Barrales Y Manijones",
    "code": "3/MC-3810",
    "description": "BARRAL CURVO SIMPLE 38 X 100CM",
    "brand": "BRONZEN",
    "price": 24122.17
  },
  {
    "category": "Barrales Y Manijones",
    "code": "3/MC-3880",
    "description": "BARRAL CURVO SIMPLE 38 X 80CM",
    "brand": "BRONZEN",
    "price": 21999.42
  },
  {
    "category": "Barrales Y Manijones",
    "code": "3/MD-3850",
    "description": "MANIJON DESPLAZADO SIMPLE Ø 38 X 500 MM",
    "brand": "BRONZEN",
    "price": 17610.56
  },
  {
    "category": "Barrales Y Manijones",
    "code": "DD22",
    "description": "BARRAL DE ACERO INOX 38MM Ø 60CM",
    "brand": "DUODICO",
    "price": 11770.29
  },
  {
    "category": "Barrales Y Manijones",
    "code": "DD23",
    "description": "BARRAL DE ACERO INOX 38MM Ø 40CM",
    "brand": "DUODICO",
    "price": 8588.16
  },
  {
    "category": "Barrales Y Manijones",
    "code": "DD24",
    "description": "BARRAL DE ACERO INOX 38MM Ø 80CM",
    "brand": "DUODICO",
    "price": 13154.4
  },
  {
    "category": "Barrales Y Manijones",
    "code": "DD241",
    "description": "BARRAL DE ACERO INOX 38MM Ø 100CM",
    "brand": "DUODICO",
    "price": 18748.8
  },
  {
    "category": "Barrales Y Manijones",
    "code": "DD2412",
    "description": "BARRAL DE ACERO INOX 38MM Ø 120CM",
    "brand": "DUODICO",
    "price": 22528.8
  },
  {
    "category": "Barrales Y Manijones",
    "code": "DD2412N",
    "description": "BARRAL DE ACERO INOX RECTANGULAR 40X 20MM 120CM NEGRO",
    "brand": "DUODICO",
    "price": 24343.2
  },
  {
    "category": "Barrales Y Manijones",
    "code": "DD241N",
    "description": "BARRAL DE ACERO INOX RECTANGULAR 40X 20MM 100CM NEGRO",
    "brand": "DUODICO",
    "price": 20557.15
  },
  {
    "category": "Barrales Y Manijones",
    "code": "DD25",
    "description": "BARRAL DE ACERO INOX RECTANGULAR 40X20MM 80CM",
    "brand": "DUODICO",
    "price": 14968.8
  },
  {
    "category": "Barrales Y Manijones",
    "code": "DD26",
    "description": "BARRAL DE ACERO INOX RECTANGULAR 40X20MM 60CM",
    "brand": "DUODICO",
    "price": 13154.4
  },
  {
    "category": "Barrales Y Manijones",
    "code": "DD61",
    "description": "BARRAL DE ACERO INOX 38MM Ø 40CM NEGRO",
    "brand": "DUODICO",
    "price": 9072.0
  },
  {
    "category": "Barrales Y Manijones",
    "code": "DD62",
    "description": "BARRAL DE ACERO INOX 38MM Ø 60CM NEGRO",
    "brand": "DUODICO",
    "price": 10886.4
  },
  {
    "category": "Barrales Y Manijones",
    "code": "DD63",
    "description": "BARRAL DE ACERO INOX 38MM Ø 80CM NEGRO",
    "brand": "DUODICO",
    "price": 14001.12
  },
  {
    "category": "Barrales Y Manijones",
    "code": "DD64",
    "description": "BARRAL DE ACERO INOX RECTANGULAR 40MM X 20MM X 80CM NEGRO",
    "brand": "DUODICO",
    "price": 15361.92
  },
  {
    "category": "Barrales Y Manijones",
    "code": "DD65",
    "description": "BARRAL DE ACERO INOX RECTANGULAR 40MM X 20MM X 60CM NEGRO",
    "brand": "DUODICO",
    "price": 13096.94
  },
  {
    "category": "Barrales Y Manijones",
    "code": "DD66",
    "description": "BARRAL DE ACERO INOX RECTANGULAR 40MM X 20MM X 40CM NEGRO",
    "brand": "DUODICO",
    "price": 11340.0
  },
  {
    "category": "Barrales Y Manijones",
    "code": "DD2525B",
    "description": "H89 MANIJON TIRADOR PARA CORREDIZA BLANCO 20CM",
    "brand": "DUODICO",
    "price": 5161.46
  },
  {
    "category": "Barrales Y Manijones",
    "code": "3/BRZ1070U",
    "description": "MANIJON CON MEDIA MANIJA BOCALLAVE UNIVERSAL ACERO INOX",
    "brand": "BRONZEN",
    "price": 18191.68
  },
  {
    "category": "Bisagra",
    "code": "21/2811",
    "description": "H81/AA258 2 CUERPOS BLANCO/12",
    "brand": "AXAL",
    "price": 81205.08
  },
  {
    "category": "Bisagra",
    "code": "21/2812",
    "description": "H81/AA258 2 CUERPOS NEGRA/12",
    "brand": "AXAL",
    "price": 81205.08
  },
  {
    "category": "Bisagra",
    "code": "21/2821",
    "description": "H82/AA260 BISAGRA 3 HOJA BLANCA X1 AXAL",
    "brand": "AXAL",
    "price": 14557.62
  },
  {
    "category": "Bisagra",
    "code": "21/2822",
    "description": "H82/AA260 BISAGRA 3 HOJAS NEGRA X1 AXAL",
    "brand": "AXAL",
    "price": 14557.62
  },
  {
    "category": "Bisagra",
    "code": "6/182B",
    "description": "H82 BLANCO TRES CUERPOS",
    "brand": "DØN",
    "price": 7136.21
  },
  {
    "category": "Bisagra",
    "code": "6/182N",
    "description": "H82 NEGRO TRES CUERPOS",
    "brand": "DØN",
    "price": 7136.21
  },
  {
    "category": "Bisagra",
    "code": "14/W81733",
    "description": "H81 CONJUNTO BLANCO",
    "brand": "FUMACA",
    "price": 6614.2
  },
  {
    "category": "Bisagra",
    "code": "14/W87132",
    "description": "H81 CONJUNTO NEGRO",
    "brand": "FUMACA",
    "price": 6614.2
  },
  {
    "category": "Bisagra",
    "code": "18/7561",
    "description": "H-103 BISAGRA REFORZADA 2 ALAS NEGRA",
    "brand": "TANIT",
    "price": 26917.72
  },
  {
    "category": "Bisagra",
    "code": "18/7564",
    "description": "H-104 BISAGRA REFORZADA 3 ALAS",
    "brand": "TANIT",
    "price": 40376.59
  },
  {
    "category": "Bisagra",
    "code": "18/7565",
    "description": "H-103 BISAGRA REFORZADA 2 ALAS BLANCA",
    "brand": "TANIT",
    "price": 26917.72
  },
  {
    "category": "Bisagra",
    "code": "DDH81B",
    "description": "BISAGRA ALUMINIO H81 BLANCO",
    "brand": "DUODICO",
    "price": 4206.38
  },
  {
    "category": "Bisagra",
    "code": "DDH81N",
    "description": "BISAGRA ALUMINIO H81 NEGRO",
    "brand": "DUODICO",
    "price": 4206.38
  },
  {
    "category": "Bisagra",
    "code": "20/101",
    "description": "FLH1 BLANCO (CAJA BLANCA) X12",
    "brand": "NACIONAL",
    "price": 24990.0
  },
  {
    "category": "Bisagra",
    "code": "20/103",
    "description": "FLH1 NEGRO (CAJA BLANCA) X12",
    "brand": "NACIONAL",
    "price": 28557.17
  },
  {
    "category": "Bisagra",
    "code": "20/104",
    "description": "H33 BLANCO (CAJA BLANCA) X12",
    "brand": "NACIONAL",
    "price": 24990.0
  },
  {
    "category": "Bisagra",
    "code": "20/106",
    "description": "H33 NEGRO (CAJA BLANCA) X12",
    "brand": "NACIONAL",
    "price": 24990.0
  },
  {
    "category": "Bisagra",
    "code": "OS-21B",
    "description": "MECANISMO OSCILO BATIENTE CORTO BLANCO 21CM",
    "brand": "DUODICO",
    "price": 50924.16
  },
  {
    "category": "Bisagra",
    "code": "OS-21N",
    "description": "MECANISMO OSCILO BATIENTE CORTO NEGRO (21CM)",
    "brand": "DUODICO",
    "price": 50924.16
  },
  {
    "category": "Bisagra",
    "code": "OS-28B",
    "description": "MECANISMO OSCILO BATIENTE MEDIANO BLANCO 28CM",
    "brand": "DUODICO",
    "price": 50924.16
  },
  {
    "category": "Bisagra",
    "code": "OS-28N",
    "description": "MECANISMO OSCILO BATIENTE MEDIANO NEGRO (28CM)",
    "brand": "DUODICO",
    "price": 50924.16
  },
  {
    "category": "Bisagra",
    "code": "18/465",
    "description": "TIJERA H36 412MM 65KG 90º XPAR TANIT",
    "brand": "TANIT",
    "price": 63320.74
  },
  {
    "category": "Bisagra",
    "code": "21/0561",
    "description": "H33 CILINDRICA BLANCO X12 AXAL",
    "brand": "AXAL",
    "price": 33687.68
  },
  {
    "category": "Bisagra",
    "code": "21/0562",
    "description": "H33 CILINDRICA NEGRO X12 AXAL",
    "brand": "AXAL",
    "price": 33687.68
  },
  {
    "category": "Bisagra",
    "code": "21/30151",
    "description": "H15 BISAGRA CAMEA BLANCO /12 AXAL",
    "brand": "AXAL",
    "price": 94532.42
  },
  {
    "category": "Bisagra",
    "code": "21/30152",
    "description": "H15 BISAGRA CAMEA NEGRO /12 AXAL",
    "brand": "AXAL",
    "price": 94532.42
  },
  {
    "category": "Bisagra",
    "code": "21/4861",
    "description": "FLH1 BISAGRA \"ROSARIO\" BLANCA AXAL",
    "brand": "AXAL",
    "price": 33687.68
  },
  {
    "category": "Bisagra",
    "code": "21/4862",
    "description": "FLH1BISAGRA \"ROSARIO\" NEGRA AXAL",
    "brand": "AXAL",
    "price": 33687.68
  },
  {
    "category": "Bisagra",
    "code": "21/60561",
    "description": "H33 CILINDRICA BLANCA /60 AXAL",
    "brand": "AXAL",
    "price": 181480.52
  },
  {
    "category": "Bisagra",
    "code": "21/6901",
    "description": "FLH2 BISAGRA BLANCO X12 AXAL",
    "brand": "AXAL",
    "price": 52288.49
  },
  {
    "category": "Bisagra",
    "code": "21/6902",
    "description": "FLH2 BISAGRA NEGRA X12 AXAL",
    "brand": "AXAL",
    "price": 52288.49
  },
  {
    "category": "Bisagra",
    "code": "DDFLH1B",
    "description": "BISAGRA ALUMINIO FLH1 DUO DICO BLANCO",
    "brand": "DUODICO",
    "price": 1949.75
  },
  {
    "category": "Bisagra",
    "code": "DDFLH1N",
    "description": "BISAGRA ALUMINIO FLH1 DUO DICO NEGRO",
    "brand": "DUODICO",
    "price": 1949.75
  },
  {
    "category": "Bisagra",
    "code": "DDH33B",
    "description": "BISAGRA ALUMINIO H33 DUO DICO BLANCO",
    "brand": "DUODICO",
    "price": 1804.46
  },
  {
    "category": "Bisagra",
    "code": "DDH33N",
    "description": "BISAGRA ALUMINIO H33 DUO DICO NEGRO",
    "brand": "DUODICO",
    "price": 1804.46
  },
  {
    "category": "Bisagra",
    "code": "14/P43002",
    "description": "BISAGRA MOSQUERA AZUL",
    "brand": "FUMACA",
    "price": 2562.25
  },
  {
    "category": "Bisagra",
    "code": "14/P43012",
    "description": "BISAGRA MOSQUERA NEGRA",
    "brand": "FUMACA",
    "price": 2787.46
  },
  {
    "category": "Bisagra",
    "code": "14/P43014",
    "description": "BISAGRA MOSQUERA BLANCA",
    "brand": "FUMACA",
    "price": 2787.46
  },
  {
    "category": "Bisagra",
    "code": "14/P53031",
    "description": "CIERRA PUERTA MOSQUITERO AZUL",
    "brand": "FUMACA",
    "price": 8386.34
  },
  {
    "category": "Bisagra",
    "code": "14/P53032",
    "description": "CIERRA PUERTA MOSQUITERO NEGRO",
    "brand": "FUMACA",
    "price": 8879.63
  },
  {
    "category": "Bisagra",
    "code": "14/P53033",
    "description": "CIERRA PUERTA MOSQUITERO BLANCO",
    "brand": "FUMACA",
    "price": 8879.63
  },
  {
    "category": "Bisagra",
    "code": "16/R33B",
    "description": "H33 BLANCA X 12 CAJA MARRON",
    "brand": "NACIONAL",
    "price": 24219.83
  },
  {
    "category": "Bisagra",
    "code": "16/R33N",
    "description": "H33 NEGRA X 12 CAJA MARRON",
    "brand": "NACIONAL",
    "price": 24219.83
  },
  {
    "category": "Bisagra",
    "code": "16/R36B",
    "description": "FLH1 BLANCA X 12 CAJA MARRON",
    "brand": "NACIONAL",
    "price": 24219.83
  },
  {
    "category": "Bisagra",
    "code": "16/R36N",
    "description": "FLH1 NEGRA X 12 CAJA MARRON",
    "brand": "NACIONAL",
    "price": 24219.83
  },
  {
    "category": "Bisagra",
    "code": "6/190",
    "description": "FLH1 NATURAL X 12",
    "brand": "NACIONAL",
    "price": 23814.76
  },
  {
    "category": "Bisagra",
    "code": "6/193",
    "description": "H33 NATURAL X 12",
    "brand": "NACIONAL",
    "price": 23814.76
  },
  {
    "category": "Bisagra",
    "code": "18/17",
    "description": "PARTE H-114 NEGRO X12 J TANIT",
    "brand": "TANIT",
    "price": 60947.29
  },
  {
    "category": "Bisagra",
    "code": "18/18",
    "description": "PARTE H-114 BLANCO X12 J TANIT",
    "brand": "TANIT",
    "price": 60947.29
  },
  {
    "category": "Bisagra",
    "code": "18/2",
    "description": "PARTE H330 RED NEGRO X12 J TANIT",
    "brand": "TANIT",
    "price": 27565.37
  },
  {
    "category": "Bisagra",
    "code": "18/289",
    "description": "PARTE H330 RED BLANCO X12 J TANIT",
    "brand": "TANIT",
    "price": 29622.87
  },
  {
    "category": "Bisagra",
    "code": "21/2611",
    "description": "H61 / AA257 BISAGRA MODENA BLANCA",
    "brand": "AXAL",
    "price": 66342.32
  },
  {
    "category": "Bisagra",
    "code": "21/2612",
    "description": "H61 / AA257 BISAGRA MODENA NEGRO",
    "brand": "AXAL",
    "price": 66342.32
  },
  {
    "category": "Bisagra",
    "code": "21/2621",
    "description": "H62 BISAGRA PUERTA BLANCO X12 AXAL",
    "brand": "AXAL",
    "price": 158624.27
  },
  {
    "category": "Bisagra",
    "code": "21/2622",
    "description": "H62 BISAGRA PUERTA NEGRO X 12 AXAL",
    "brand": "AXAL",
    "price": 158624.27
  },
  {
    "category": "Bisagra",
    "code": "DD14",
    "description": "H62 BISAGRA COLOR NEGRO",
    "brand": "DUODICO",
    "price": 3035.34
  },
  {
    "category": "Bisagra",
    "code": "DD15B",
    "description": "H61 BISAGRA COLOR BLANCO",
    "brand": "DUODICO",
    "price": 3154.79
  },
  {
    "category": "Bisagra",
    "code": "DD15N",
    "description": "H61 BISAGRA COLOR NEGRO",
    "brand": "DUODICO",
    "price": 3154.79
  },
  {
    "category": "Bisagra",
    "code": "DD2609",
    "description": "H62 BISAGRA MODENA COLOR BLANCO",
    "brand": "DUODICO",
    "price": 3128.83
  },
  {
    "category": "Bisagra",
    "code": "DD2610",
    "description": "H62 BISAGRA MODENA COLOR NEGRA",
    "brand": "DUODICO",
    "price": 3419.71
  },
  {
    "category": "Bisagra",
    "code": "DD2809",
    "description": "H62 BISAGRA MODENA COLOR BLANCO",
    "brand": "DUODICO",
    "price": 3419.71
  },
  {
    "category": "Bisagra",
    "code": "OS-32B",
    "description": "MECANISMO OSCILO BATIENTE LARGO BLANCO (32CM)",
    "brand": "DUODICO",
    "price": 50924.16
  },
  {
    "category": "Bisagra",
    "code": "OS-32N",
    "description": "MECANIMOS OSCILO BATIENTE LARGO NEGRO (32CM)",
    "brand": "DUODICO",
    "price": 50924.16
  },
  {
    "category": "Bisagra",
    "code": "18/14",
    "description": "H-62 NEW NEGRO X1 J TANIT",
    "brand": "TANIT",
    "price": 9869.83
  },
  {
    "category": "Bisagra",
    "code": "18/15",
    "description": "H-62 NEW BLANCO X1 J TANIT",
    "brand": "TANIT",
    "price": 9869.83
  },
  {
    "category": "Bisagra",
    "code": "18/5139",
    "description": "H-61 NEW NEGRO X1 TANIT",
    "brand": "TANIT",
    "price": 7280.87
  },
  {
    "category": "Bisagra",
    "code": "18/5140",
    "description": "H-61 NEW BLANCO X1 TANIT",
    "brand": "TANIT",
    "price": 7280.87
  },
  {
    "category": "Bisagra",
    "code": "3/BRZ-5110",
    "description": "BISAGRA OMEGA ACERO INOXIDABLE 100MMX75MMX2,75MM PAR",
    "brand": "BRONZEN",
    "price": 4429.29
  },
  {
    "category": "Bisagra",
    "code": "14/H22602",
    "description": "BISAGRA 2X3X1 1/2 ZINCADA ESPESOR 1,5",
    "brand": "FUMACA",
    "price": 1240.67
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "DD20",
    "description": "LIMITADOR DE ACERO REGULABLE X UNIDAD 260MM- 18MM ANCHO",
    "brand": "DUODICO",
    "price": 3024.0
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "DD21",
    "description": "LIMITADOR DE ACERO REGULABLE X UNIDAD 350MM LARGO- 18MM ANCHO",
    "brand": "DUODICO",
    "price": 3648.96
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "21/2201",
    "description": "BRAZO EMPUJE 200MM COPLANAR BLANCO AXAL",
    "brand": "AXAL",
    "price": 8204.21
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "21/2202",
    "description": "BRAZO EMPUJE 200MM COPLANAR NEGRO AXAL",
    "brand": "AXAL",
    "price": 8203.27
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "21/2301",
    "description": "BRAZO EMPUJE 300MM COPLANAR BLANCO AXAL",
    "brand": "AXAL",
    "price": 8397.38
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "21/2302",
    "description": "BRAZO EMPUJE 300MM COPLANAR NEGRO AXAL",
    "brand": "AXAL",
    "price": 8397.38
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "21/2401",
    "description": "BRAZO EMPUJE 400MM COPLANAR BLANCO AXAL",
    "brand": "AXAL",
    "price": 9072.25
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "21/2402",
    "description": "BRAZO EMPUJE 400MM COPLANAR NEGRO AXAL",
    "brand": "AXAL",
    "price": 9072.25
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "14/X82032",
    "description": "BRAZO DE EMPUJE HERRERO 20CM NEGRO",
    "brand": "FUMACA",
    "price": 7710.36
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "14/X82033",
    "description": "BRAZO DE EMPUJE HERRERO 20CM BLANCO",
    "brand": "FUMACA",
    "price": 7710.36
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "14/X83032",
    "description": "BRAZO DE EMPUJE HERRERO 30CM NEGRO",
    "brand": "FUMACA",
    "price": 8602.71
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "14/X83033",
    "description": "BRAZO DE EMPUJE HERRERO 30CM BLANCO",
    "brand": "FUMACA",
    "price": 8602.71
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "14/X84032",
    "description": "BRAZO DE EMPUJE HERRERO 40CM NEGRO",
    "brand": "FUMACA",
    "price": 9214.86
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "14/X84033",
    "description": "BRAZO DE EMPUJE HERRERO 40CM BLANCO",
    "brand": "FUMACA",
    "price": 9214.86
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "14/X90132",
    "description": "H14 TRABA POSTIGO NEGRO",
    "brand": "FUMACA",
    "price": 1831.41
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "14/X90133",
    "description": "H14 TRABA POSTIGO BLANCO",
    "brand": "FUMACA",
    "price": 1831.41
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "12/C50",
    "description": "BRAZO EMPUJE HERRERO FRANCA 30 X UNID NEGRO",
    "brand": "NACIONAL",
    "price": 5097.96
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "12/C51",
    "description": "BRAZO EMPUJE HERRERO FRANCA 20 X UNID BLANCO",
    "brand": "NACIONAL",
    "price": 4698.12
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "12/C52",
    "description": "BRAZO EMPUJE HERRERO FRANCA 20 X UNID NEGRO",
    "brand": "NACIONAL",
    "price": 4698.12
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "12/C53",
    "description": "BRAZO EMPUJE HERRERO FRANCA 30 X UNID BLANCO",
    "brand": "NACIONAL",
    "price": 5097.96
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "12/C54",
    "description": "BRAZO EMPUJE HERRERO FRANCA 40X UNID NEGRO",
    "brand": "NACIONAL",
    "price": 5597.76
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "12/C55",
    "description": "BRAZO EMPUJE HERRERO FRANCA 40X UNID BLANCO",
    "brand": "NACIONAL",
    "price": 5597.76
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "DD2507B",
    "description": "H63 BRAZO DE EMPUJE MODENA 25CM COLOR NEGRO",
    "brand": "DUODICO",
    "price": 12700.8
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "DD2507N",
    "description": "H63 BRAZO DE EMPUJE MODENA 25CM COLOR BLANCO",
    "brand": "DUODICO",
    "price": 12700.8
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "DD2508B",
    "description": "H63 BRAZO DE EMPUJE MODENA 16CM COLOR BLANCO",
    "brand": "DUODICO",
    "price": 9564.48
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "DD2508N",
    "description": "H63 BRAZO DE EMPUJE MODENA 16CM COLOR NEGRO",
    "brand": "DUODICO",
    "price": 9564.48
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "DD26B",
    "description": "H63 BRAZO EMPUJE MODENA 19CM COLOR BLANCO",
    "brand": "DUODICO",
    "price": 10342.21
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "DD26N",
    "description": "H63 BRAZO EMPUJE MODENA 19CM COLOR NEGRO",
    "brand": "DUODICO",
    "price": 10342.21
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "14/X80040R6",
    "description": "H53 LIMITADOR BANDEROLA 150MM X PAR",
    "brand": "FUMACA",
    "price": 6302.86
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "14/X82540R6",
    "description": "H53 LIMITADOR BANDEROLA 250MM X PAR",
    "brand": "FUMACA",
    "price": 9613.34
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "12/C34",
    "description": "H53 LIMITADOR LARGO- NATURAL",
    "brand": "NACIONAL",
    "price": 9496.2
  },
  {
    "category": "Brazo Empuje Y Banderola",
    "code": "12/C35",
    "description": "H53 LIMITADOR CORTO-NATURAL",
    "brand": "NACIONAL",
    "price": 9496.2
  },
  {
    "category": "Burlete",
    "code": "15/T71",
    "description": "CUÑA FINA W-PVC 4,1KG",
    "brand": "LINEA 2",
    "price": 30486.13
  },
  {
    "category": "Burlete",
    "code": "15/T72",
    "description": "CUÑA MEDIANA V-PVC 3,3KG",
    "brand": "LINEA 2",
    "price": 42657.93
  },
  {
    "category": "Burlete",
    "code": "15/T73",
    "description": "CUÑA GRUESA U-PVC",
    "brand": "LINEA 2",
    "price": 49743.43
  },
  {
    "category": "Burlete",
    "code": "15/T63",
    "description": "PARAGUAYA REV TUBULAR-PVC 6,2KG",
    "brand": "LINEA 2",
    "price": 40298.87
  },
  {
    "category": "Burlete",
    "code": "15/T67",
    "description": "PARAGUAYA GRANDE-PVC 6,9KG",
    "brand": "LINEA 2",
    "price": 45220.24
  },
  {
    "category": "Burlete",
    "code": "B15/T59",
    "description": "PARAGUAYA EXTRA GRANDE-PVC 9KG",
    "brand": "LINEA 2",
    "price": 63949.41
  },
  {
    "category": "Burlete",
    "code": "b15/T59",
    "description": "PARAGUAYA EXTRA GRANDE-PVC 9KG",
    "brand": "LINEA 2",
    "price": 60903.96
  },
  {
    "category": "Burlete De Goma",
    "code": "14/1253",
    "description": "BURLETE B69 LIGOM",
    "brand": "LIGOM SRL",
    "price": 56938.07
  },
  {
    "category": "Burlete De Goma",
    "code": "14/1268",
    "description": "BURLETE GUA-160 LIGOM",
    "brand": "LIGOM SRL",
    "price": 172181.7
  },
  {
    "category": "Burlete De Goma",
    "code": "14/1275",
    "description": "BURLETE GUA-162 LIGOM",
    "brand": "LIGOM SRL",
    "price": 80484.92
  },
  {
    "category": "Burlete De Goma",
    "code": "14/1308",
    "description": "BURLETE B79 LIGOM",
    "brand": "LIGOM SRL",
    "price": 55001.83
  },
  {
    "category": "Burlete De Goma",
    "code": "14/L1271",
    "description": "BURLETE GUA-161 LIGOM",
    "brand": "LIGOM SRL",
    "price": 76542.84
  },
  {
    "category": "Burlete De Goma",
    "code": "7/80001",
    "description": "B52 X 100 MTS- BURLETE DE GOMA",
    "brand": "NACIONAL",
    "price": 63952.71
  },
  {
    "category": "Burlete De Goma",
    "code": "7/80004",
    "description": "B67 X 100 MTS-BURLETE DE GOMA",
    "brand": "NACIONAL",
    "price": 89533.78
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90022",
    "description": "CUBRE FLEJE PARTE \"AGT\" X 25 MTS",
    "brand": "NACIONAL",
    "price": 14191.53
  },
  {
    "category": "Burlete De Pvc",
    "code": "15/T57",
    "description": "TAPA 36-PVC 5,3KG",
    "brand": "NACIONAL",
    "price": 37959.81
  },
  {
    "category": "Burlete De Pvc",
    "code": "15/T74",
    "description": "LATERAL N° 5 GRANDE-PVC 8,6KG",
    "brand": "NACIONAL",
    "price": 32055.51
  },
  {
    "category": "Burlete De Pvc",
    "code": "15/T900",
    "description": "BURLETE ESPEJO BLANCO 50M",
    "brand": "NACIONAL",
    "price": 37991.94
  },
  {
    "category": "Burlete De Pvc",
    "code": "15/T901",
    "description": "BURLETE ESPEJO NEGRO 50M",
    "brand": "NACIONAL",
    "price": 37991.94
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90002",
    "description": "B44 TAPA POSTIGON X 100 MTS",
    "brand": "NACIONAL",
    "price": 56965.36
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90008",
    "description": "CORDON MOSQ 4.5 GRIS X 100 MTS",
    "brand": "NACIONAL",
    "price": 10307.15
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90009",
    "description": "CORDON MOSQ 4.5 NEGRO X 100 MTS",
    "brand": "NACIONAL",
    "price": 10307.15
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90011",
    "description": "CORDON MOSQ 5 GRIS X 100 MTS",
    "brand": "NACIONAL",
    "price": 11247.35
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90012",
    "description": "CORDON MOSQ 5 NEGRO X 100 MTS",
    "brand": "NACIONAL",
    "price": 11247.35
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90014",
    "description": "CORDON MOSQ 5.5 GRIS X 100 MTS",
    "brand": "NACIONAL",
    "price": 12306.64
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90015",
    "description": "CORDON MOSQ 5.5 NEGRO X 100 MTS",
    "brand": "NACIONAL",
    "price": 12306.64
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90017",
    "description": "CORDON MOSQ 6 GRIS X 100 MTS",
    "brand": "NACIONAL",
    "price": 13410.78
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90018",
    "description": "CORDON MOSQ 6 NEGRO X 100 MTS",
    "brand": "NACIONAL",
    "price": 13410.78
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90020",
    "description": "CORDON MOSQ 7 GRIS X 100 MTS",
    "brand": "NACIONAL",
    "price": 15512.56
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90021",
    "description": "CORDON MOSQ 7 NEGRO X 100 MTS",
    "brand": "NACIONAL",
    "price": 15512.56
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90023",
    "description": "CUÑA \" V \" MEDIANA X 100 MTS",
    "brand": "NACIONAL",
    "price": 36412.71
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90024",
    "description": "CUÑA MULTI G X 100 MTS",
    "brand": "NACIONAL",
    "price": 140965.4
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90025",
    "description": "CUÑA MULTI X 100 MTS",
    "brand": "NACIONAL",
    "price": 41392.53
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90026",
    "description": "CUÑA Nº 0 VIDRIO REPAR.X 100 MTS",
    "brand": "NACIONAL",
    "price": 14755.92
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90027",
    "description": "CUÑA Nº 10 ESPECIAL 5 X 100 MTS",
    "brand": "NACIONAL",
    "price": 33982.86
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90028",
    "description": "CUÑA Nº 10 VIDRIO REP X 100 MTS",
    "brand": "NACIONAL",
    "price": 18470.48
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90029",
    "description": "CUÑA Nº 11 VIDRIO REP X 100 MTS",
    "brand": "NACIONAL",
    "price": 16954.17
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90030",
    "description": "CUÑA Nº 12 VIDRIO REP X 100 MTS",
    "brand": "NACIONAL",
    "price": 23859.46
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90031",
    "description": "CUÑA Nº 13 VIDRIO REP X 100 MTS",
    "brand": "NACIONAL",
    "price": 20757.21
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90032",
    "description": "CUÑA Nº 14 X 100 MTS.",
    "brand": "NACIONAL",
    "price": 19288.78
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90033",
    "description": "CUÑA Nº 15 X 100 MTS",
    "brand": "NACIONAL",
    "price": 40045.99
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90042",
    "description": "CUÑA TUBITO PLACA X 100 MTS",
    "brand": "NACIONAL",
    "price": 39188.46
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90049",
    "description": "BURLETE FELPA PVC 7 X 4.5 GRIS X 100 MTS",
    "brand": "NACIONAL",
    "price": 10672.56
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90050",
    "description": "BURLETE FELPA PVC 7 X 4.5 NEGRA X 100 MTS",
    "brand": "NACIONAL",
    "price": 10672.56
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90052",
    "description": "GG PORTA ACRILICO X 100 MTS",
    "brand": "NACIONAL",
    "price": 34592.56
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90053",
    "description": "LAT. MOQU. PESADO X 100 MTS",
    "brand": "NACIONAL",
    "price": 49739.42
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90054",
    "description": "LAT. MOSQ. LIVIANO X 100 MTS",
    "brand": "NACIONAL",
    "price": 41351.9
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90055",
    "description": "PARTE T X 100 MTS",
    "brand": "NACIONAL",
    "price": 22343.17
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90058",
    "description": "TAPA POSTIGO (TAPA 25) X 50 MTS",
    "brand": "NACIONAL",
    "price": 17859.56
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90059",
    "description": "TAPA PUERTA PESADA (TAPA 45) X 50 MTS",
    "brand": "NACIONAL",
    "price": 47290.14
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90062",
    "description": "TUBITO PAÑO FIJO X 50 MTS",
    "brand": "NACIONAL",
    "price": 29574.65
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90063",
    "description": "TUBITO PAÑO FIJO X 50 MTS GRANDE",
    "brand": "NACIONAL",
    "price": 45984.23
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90064",
    "description": "TUBO TABIQUERIA X 50 MTS",
    "brand": "NACIONAL",
    "price": 59189.03
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90065",
    "description": "UNIVERSAL ESTANDAR X 100 MTS",
    "brand": "NACIONAL",
    "price": 39227.93
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90067",
    "description": "UNIVERSAL LIVIANO X 100 MTS",
    "brand": "NACIONAL",
    "price": 34021.89
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90071",
    "description": "UNIVERSAL PESADO X 100 MTS",
    "brand": "NACIONAL",
    "price": 44336.04
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90076",
    "description": "TAPA B71 PESADA X 50 MTS",
    "brand": "NACIONAL",
    "price": 55663.65
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90085",
    "description": "CORDON MOSQ 4 NEGRO X 100 MTS",
    "brand": "NACIONAL",
    "price": 9387.97
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90001",
    "description": "AGM TOPE DE MAMPARA X 100 MTS",
    "brand": "NACIONAL",
    "price": 44944.55
  },
  {
    "category": "Burlete De Pvc",
    "code": "15/T183",
    "description": "B52 PVC 3,1KG",
    "brand": "NACIONAL",
    "price": 27162.46
  },
  {
    "category": "Burlete De Pvc",
    "code": "15/T189",
    "description": "B29 PVC 4,1KG",
    "brand": "NACIONAL",
    "price": 35300.16
  },
  {
    "category": "Burlete De Pvc",
    "code": "15/T190",
    "description": "B30 PVC 3,3KG",
    "brand": "NACIONAL",
    "price": 47088.3
  },
  {
    "category": "Burlete De Pvc",
    "code": "15/T191",
    "description": "B31 PVC 6,8KG",
    "brand": "NACIONAL",
    "price": 55957.96
  },
  {
    "category": "Burlete De Pvc",
    "code": "15/T199",
    "description": "AEL-BURLETE",
    "brand": "NACIONAL",
    "price": 51680.99
  },
  {
    "category": "Burlete De Pvc",
    "code": "15/T66",
    "description": "PARAGUAYA XXG-PVC 11 KG",
    "brand": "NACIONAL",
    "price": 76192.84
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90003",
    "description": "B52 PVC X 100 MTS",
    "brand": "NACIONAL",
    "price": 28431.54
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90004",
    "description": "B70 PVC LAT. MOSQ. MOD. X 100 MTS",
    "brand": "NACIONAL",
    "price": 50863.18
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90034",
    "description": "CUÑA Nº 16 PARAGUAYITA X 100 MTS",
    "brand": "NACIONAL",
    "price": 20852.9
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90035",
    "description": "CUÑA Nº 17 MEDIANA X 100 MTS",
    "brand": "NACIONAL",
    "price": 35820.4
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90036",
    "description": "CUÑA Nº 18 GRANDE X 100 MTS",
    "brand": "NACIONAL",
    "price": 41550.77
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90037",
    "description": "CUÑA Nº 20 X 100 MTS",
    "brand": "NACIONAL",
    "price": 15024.76
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90038",
    "description": "CUÑA Nº 21 X 100 MTS",
    "brand": "NACIONAL",
    "price": 35361.0
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90039",
    "description": "CUÑA Nº 22 X 100 MTS",
    "brand": "NACIONAL",
    "price": 39626.15
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90040",
    "description": "CUÑA PARAG. MEDIANA X 100 MTS",
    "brand": "NACIONAL",
    "price": 47594.12
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90041",
    "description": "CUÑA PARAG. PESADA X 100 MTS",
    "brand": "NACIONAL",
    "price": 54955.88
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90077",
    "description": "CUÑA Nº 24 X 100 MTS",
    "brand": "NACIONAL",
    "price": 50106.53
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90078",
    "description": "CUÑA ESTANDAR X 100 MTS",
    "brand": "NACIONAL",
    "price": 43599.42
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90081",
    "description": "CUÑA ESTANDAR GRIS X 100 MTS",
    "brand": "NACIONAL",
    "price": 48748.77
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90082",
    "description": "CUÑA ESTAND CRISTAL X 100 MTS",
    "brand": "NACIONAL",
    "price": 58501.06
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90083",
    "description": "CUÑA ESTANDAR CHICA (ESPECIAL) X 100 MTS",
    "brand": "NACIONAL",
    "price": 41423.35
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90084",
    "description": "CUÑA MULTI G PVC X 100 MTS",
    "brand": "NACIONAL",
    "price": 57279.7
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90091",
    "description": "B57 PVC X 100 MTS",
    "brand": "NACIONAL",
    "price": 28454.83
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90092",
    "description": "B67 PVC X 100 MTS",
    "brand": "NACIONAL",
    "price": 39086.52
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90093",
    "description": "B68 PVC X 100 MTS",
    "brand": "NACIONAL",
    "price": 47979.67
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90096",
    "description": "CUÑA EXTRA GRANDE X100 MTS",
    "brand": "NACIONAL",
    "price": 51604.66
  },
  {
    "category": "Burlete De Pvc",
    "code": "7/90097",
    "description": "CUÑA XL",
    "brand": "NACIONAL",
    "price": 59374.24
  },
  {
    "category": "Calzos",
    "code": "12/C42",
    "description": "CALZOS 2 MM X100 ROJO",
    "brand": "NACIONAL",
    "price": 3922.24
  },
  {
    "category": "Calzos",
    "code": "12/C43",
    "description": "CALZOS 3 MM X100 VERDE",
    "brand": "NACIONAL",
    "price": 4224.98
  },
  {
    "category": "Calzos",
    "code": "12/C44",
    "description": "CALZOS 4 MM X100 AMARILLO",
    "brand": "NACIONAL",
    "price": 4653.38
  },
  {
    "category": "Calzos",
    "code": "12/C45",
    "description": "CALZOS 5 MM X100 AZUL",
    "brand": "NACIONAL",
    "price": 4952.3
  },
  {
    "category": "Calzos",
    "code": "12/C46",
    "description": "CALZOS 6 MM X100 NEGRO",
    "brand": "NACIONAL",
    "price": 5445.44
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "18/5147",
    "description": "H-92 ALD. FLORENCIA BCO. DER. X1",
    "brand": "TANIT",
    "price": 23443.32
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "18/5148",
    "description": "H-92 ALD. FLORENCIA BCO. IZQ. X1",
    "brand": "TANIT",
    "price": 23443.32
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "18/5149",
    "description": "H-92 ALD. FLORENCIA NGO. DER. X1",
    "brand": "TANIT",
    "price": 23443.32
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "18/5150",
    "description": "H-92 ALD. FLORENCIA NGO. IZQ. X1",
    "brand": "TANIT",
    "price": 23443.32
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "23/T005-01",
    "description": "T005-01 BARRAL 1M ROJO JAQUE",
    "brand": "JAQUE",
    "price": 22911.1
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "23/T290-00",
    "description": "T290-00 MANIJONES ANTIP PUSH NEGRO T290-00",
    "brand": "JAQUE",
    "price": 121586.54
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "23/T291-00",
    "description": "T291-00 FALLEBA ANTIPANICO NEGRO",
    "brand": "JAQUE",
    "price": 55633.69
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "23/T291-01",
    "description": "T291-01 TUBO FALLEBA ANTIPANICO NEGRO",
    "brand": "JAQUE",
    "price": 34273.64
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "23/T300-00",
    "description": "T300-00 CURRADURA ANTIP TOUCH ROJO",
    "brand": "JAQUE",
    "price": 185881.74
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "23/T800M10",
    "description": "T800M10 MANIJA ANTIPANICO YALE NEGRO",
    "brand": "JAQUE",
    "price": 76728.37
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DD26-114A",
    "description": "BARRAL DESPLAZADO ACERO INOX 60CM",
    "brand": "DUODICO",
    "price": 18469.08
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DD26-114N",
    "description": "BARRAL DESPLAZADO ACERO INOX 60CM NEGRO",
    "brand": "DUODICO",
    "price": 18469.08
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DD26-115A",
    "description": "BARRAL DESPLAZADO ACERO INOX 100CM",
    "brand": "DUODICO",
    "price": 23530.88
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DD26-115N",
    "description": "BARRAL DESPLAZADO ACERO INOX 100CM NEGRO",
    "brand": "DUODICO",
    "price": 23530.88
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DD26-116A",
    "description": "BARRAL DESPLAZADO ACERO INOX 180CM",
    "brand": "DUODICO",
    "price": 39523.3
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DD26-116N",
    "description": "BARRAL DESPLAZADO ACERO INOX 180CM NEGRO",
    "brand": "DUODICO",
    "price": 39523.3
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DD26-117A",
    "description": "BARRAL DESPLAZADO ACERO INOX 80CM DOBLE",
    "brand": "DUODICO",
    "price": 34048.73
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DD26-117N",
    "description": "BARRAL DESPLAZADO ACERO INOX 80CM DOBLE-NEGRO",
    "brand": "DUODICO",
    "price": 34048.73
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DD26-118N",
    "description": "H89 TIRADOR ALUMINIO NEGRO 30CM",
    "brand": "DUODICO",
    "price": 7260.75
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DD26-119B",
    "description": "H89 TIRADOR ALUMINIO BLANCO 30CM",
    "brand": "DUODICO",
    "price": 7260.75
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DDH89LB",
    "description": "H89 TIRADOR ALUMINIO BLANCO 20CM",
    "brand": "DUODICO",
    "price": 5022.86
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DDH89LN",
    "description": "H89 TIRADOR ALUMINIO NEGRO 20CM",
    "brand": "DUODICO",
    "price": 5022.86
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "21/110001405",
    "description": "H53/AA261 AXAL LIMITADOR 250MM/PAR",
    "brand": "AXAL",
    "price": 17593.38
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "21/110001505",
    "description": "H53/AA261 AXAL LIMITADOR 150MM/PAR",
    "brand": "AXAL",
    "price": 16745.79
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "13/FA-200-N",
    "description": "PASADOR BANDEROLA ALUMINIO NEGRO",
    "brand": "BRONZEN",
    "price": 2224.22
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DD17",
    "description": "H36-TIJERA DE ACERO 80 KG 510MM LARGO X UNI",
    "brand": "DUODICO",
    "price": 8875.44
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DD18",
    "description": "H36-TIJERA DE ACERO 45 KG 360MM LARGO X UNI",
    "brand": "DUODICO",
    "price": 5186.16
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DD26-120A",
    "description": "H36-TIJERA DE ACERO 155 KG 800MM LARGO X UNI",
    "brand": "DUODICO",
    "price": 18342.32
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DD26-121A",
    "description": "H36-TIJERA DE ACERO 110 KG 600MM LARGO X UNI",
    "brand": "DUODICO",
    "price": 12277.19
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "15/T677",
    "description": "XXG MAX PVC 12 KG",
    "brand": "NACIONAL",
    "price": 82548.63
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "14/1172",
    "description": "BURLETE TITO B37 LIGOM",
    "brand": "LIGOM SRL",
    "price": 76800.23
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "1/C103",
    "description": "CERRADURA INTERIOR PARA BAÑO",
    "brand": "CERRATEX",
    "price": 7730.53
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "3/BRZ-1130-B",
    "description": "CERRADURA P/VENTANA CORREDIZA BLANCA",
    "brand": "BRONZEN",
    "price": 5867.36
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "18/7510",
    "description": "H-101 C/CERRADURA MILANO BLANCO",
    "brand": "TANIT",
    "price": 42245.99
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "18/7549",
    "description": "H-101 C/CERRADURA MILANO NEGRO",
    "brand": "TANIT",
    "price": 42245.99
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "21/030001010",
    "description": "PARTE B/AA530 HYDRO ESCUADRA P/MOSQ/100 AXAL",
    "brand": "AXAL",
    "price": 27896.79
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "21/08000007",
    "description": "A700 ESCUADRA ALCEMAR X1 AXAL",
    "brand": "AXAL",
    "price": 2002.03
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "18/8959",
    "description": "HA-08 VICTORIA NEGRO C/LLAVE TANIT",
    "brand": "TANIT",
    "price": 53059.59
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "18/8960",
    "description": "HA-08 VICTORIA BLANCO C/LLAVE TANIT",
    "brand": "TANIT",
    "price": 53059.59
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "12/C48",
    "description": "COLOCADOR MOSQUITERO DOBLE METALICO-RAVIOLERA",
    "brand": "NACIONAL",
    "price": 5178.88
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "18/11",
    "description": "KIT-002 MODENA 45 X1 TANIT",
    "brand": "TANIT",
    "price": 2453.25
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "18/10",
    "description": "KIT-001 MODENA 90 X1 TANIT",
    "brand": "TANIT",
    "price": 1887.1
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "18/0000",
    "description": "CREDITO POR DESCUENTO",
    "brand": "TANIT",
    "price": 197187.63
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "3/FA-206B",
    "description": "PASADOR RECTO BLANCO 250MM H42",
    "brand": "BRONZEN",
    "price": 3856.89
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "3/FA-207-B",
    "description": "PASADOR RECTO BLANCO 480MM H42",
    "brand": "BRONZEN",
    "price": 8944.66
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "3/FA-207-N",
    "description": "PASADOR RECTO NEGRO 480MM H42",
    "brand": "BRONZEN",
    "price": 8944.66
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DD26-141",
    "description": "CINTA DECORATIVA ACERO BRILLANTE 20MM X 5M",
    "brand": "DUODICO",
    "price": 10851.75
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "DD26-142",
    "description": "CINTA DECORATIVA ACERO OPACO 20MM X 5M",
    "brand": "DUODICO",
    "price": 10851.75
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "13/CH3003",
    "description": "3003 RODAMIENTO REGIST. LINEA HERRERO (50)",
    "brand": "CHAMICAL",
    "price": 2671.35
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "13/CH3302CR",
    "description": "RODAMI REGULABLE 3302-CRX MODENA 80KG",
    "brand": "CHAMICAL",
    "price": 10325.91
  },
  {
    "category": "Carpinteria De Aluminio",
    "code": "12/T1",
    "description": "TORNILLO PAN FRAMING X1000",
    "brand": "NACIONAL",
    "price": 11328.8
  },
  {
    "category": "Cerradura",
    "code": "18/4051",
    "description": "H94 CIRCEO KH ANTIPANICO BARRAL VERDE Y SOPORTES",
    "brand": "TANIT",
    "price": 187044.51
  },
  {
    "category": "Cerradura",
    "code": "18/4053",
    "description": "H97 CERRADURA CON LLAVE ANTIPANICO",
    "brand": "TANIT",
    "price": 93314.76
  },
  {
    "category": "Cerradura",
    "code": "DD3030A",
    "description": "TAMBOR 30-30 DUODICO LLAVE CUADRADA ECO",
    "brand": "DUODICO",
    "price": 6211.8
  },
  {
    "category": "Cerradura",
    "code": "DD31",
    "description": "CERRADURA H51 PARA PUERTA PIVOT-VAIVEN",
    "brand": "DUODICO",
    "price": 13267.8
  },
  {
    "category": "Cerradura",
    "code": "DD3502",
    "description": "TAMBOR CILINDRO LINEA A30 30X50 LLAVE CUADRDA",
    "brand": "DUODICO",
    "price": 8977.15
  },
  {
    "category": "Cerradura",
    "code": "DD36",
    "description": "CERROJO CON TAMBOR PARA VENTANA CORREDIZA A30/A40/MODENA 45",
    "brand": "DUODICO",
    "price": 8316.0
  },
  {
    "category": "Cerradura",
    "code": "DDB19",
    "description": "TAMBOR 30-30 PARA CERRADURA",
    "brand": "DUODICO",
    "price": 7680.96
  },
  {
    "category": "Cerradura",
    "code": "23/501",
    "description": "501 CERROJO DE EMBUTIR ANDIF (30)",
    "brand": "ANDIF",
    "price": 19043.84
  },
  {
    "category": "Cerradura",
    "code": "23/515",
    "description": "515 CERROJOS DE EMBUTIR P/PUERTA CORREDIZA ANDIF (30)",
    "brand": "ANDIF",
    "price": 25522.83
  },
  {
    "category": "Cerradura",
    "code": "23/520AZUL",
    "description": "520 AZ CERRADURA EMBUTIR CORREDIZA ANDIF",
    "brand": "ANDIF",
    "price": 29265.7
  },
  {
    "category": "Cerradura",
    "code": "23/851",
    "description": "851 CERRADURA DE EMBUTIR ANDIF (30)",
    "brand": "ANDIF",
    "price": 21326.8
  },
  {
    "category": "Cerradura",
    "code": "23/852",
    "description": "852 CERRADURA ANDIF ANCHA (25)",
    "brand": "ANDIF",
    "price": 21326.8
  },
  {
    "category": "Cerradura",
    "code": "23/852FC",
    "description": "852 FC CERRADURA EMBUTIR C/FRENTE CURVO ANDIF (25)",
    "brand": "ANDIF",
    "price": 21326.8
  },
  {
    "category": "Cerradura",
    "code": "23/855",
    "description": "855 CERRADURA ANDIF ANCHA (25)",
    "brand": "ANDIF",
    "price": 21326.8
  },
  {
    "category": "Cerradura",
    "code": "23/857",
    "description": "857 CERRADURA ANDIF ANGOSTA (50)",
    "brand": "ANDIF",
    "price": 21326.8
  },
  {
    "category": "Cerradura",
    "code": "23/85740",
    "description": "857/40 CERRUDURA ANGOSTA ANDIF (50)",
    "brand": "ANDIF",
    "price": 21326.8
  },
  {
    "category": "Cerradura",
    "code": "23/858",
    "description": "858 CERRADURA ANDIF DOBLE PERNO (25)",
    "brand": "ANDIF",
    "price": 24028.79
  },
  {
    "category": "Cerradura",
    "code": "2/2017",
    "description": "CERRADURA CANDEX DUE",
    "brand": "CANDEX",
    "price": 18326.0
  },
  {
    "category": "Cerradura",
    "code": "1/C100",
    "description": "TRABA PUERTA PARA BAÑO LIBRE/OCUPADO",
    "brand": "CERRATEX",
    "price": 3227.46
  },
  {
    "category": "Cerradura",
    "code": "1/C101D",
    "description": "CERRADURA INTERIOR FRENTE 185MM ZINCADA DERECHA",
    "brand": "CERRATEX",
    "price": 5694.67
  },
  {
    "category": "Cerradura",
    "code": "1/C101I",
    "description": "CERRADURA INTERIOR FRENTE 185MM ZINCADA IZQUIERDA",
    "brand": "CERRATEX",
    "price": 5694.67
  },
  {
    "category": "Cerradura",
    "code": "1/C105",
    "description": "CERRADURA CORREDIZA DE INTERIOR FRENTE 185MM ZINCADA",
    "brand": "CERRATEX",
    "price": 7231.06
  },
  {
    "category": "Cerradura",
    "code": "1/C106",
    "description": "CERRADURA CORREDIZA",
    "brand": "CERRATEX",
    "price": 7231.06
  },
  {
    "category": "Cerradura",
    "code": "1/C2004",
    "description": "CERRADURA DOBLE PERNO 4 PLACAS",
    "brand": "CERRATEX",
    "price": 17962.91
  },
  {
    "category": "Cerradura",
    "code": "1/C2102D",
    "description": "CERRADURA PARA PUERTA EXTERIOR E INTERIOR ZINCADA DERECHA",
    "brand": "CERRATEX",
    "price": 13083.91
  },
  {
    "category": "Cerradura",
    "code": "1/C2102I",
    "description": "CERRADURA PARA PUERTA EXTERIOR E INTERIOR ZINCADA IZQUIERDA",
    "brand": "CERRATEX",
    "price": 13083.91
  },
  {
    "category": "Cerradura",
    "code": "1/C3000D",
    "description": "CERRADURA CAJA ANGOSTA ZINCADA",
    "brand": "CERRATEX",
    "price": 13003.34
  },
  {
    "category": "Cerradura",
    "code": "1/C3000I",
    "description": "CERRADURA CAJA ANGOSTA ZINCADA IZQUIERDA",
    "brand": "CERRATEX",
    "price": 13003.34
  },
  {
    "category": "Cerradura",
    "code": "1/C650",
    "description": "CERROJO DE SEGURIDAD DOBLE PERNO",
    "brand": "CERRATEX",
    "price": 13639.86
  },
  {
    "category": "Cerradura",
    "code": "1/C652",
    "description": "CERROJO CORREDIZO ZINCADO",
    "brand": "CERRATEX",
    "price": 13639.86
  },
  {
    "category": "Cerradura",
    "code": "1/C2000",
    "description": "CERRADURA ZINCADA ANCHA EXTERIOR FIJA FRENTE REDONDO",
    "brand": "CERRATEX",
    "price": 13296.37
  },
  {
    "category": "Cerradura",
    "code": "3/BRZ-1022",
    "description": "LIBRE/OCUPADO CERR DE APLICAR RECT C/TIR E IND",
    "brand": "BRONZEN",
    "price": 20561.34
  },
  {
    "category": "Cerradura",
    "code": "DD3030",
    "description": "TAMBOR 30-30 DUODICO CON LLAVE CUADRADA",
    "brand": "DUODICO",
    "price": 7629.55
  },
  {
    "category": "Cerradura",
    "code": "DD19",
    "description": "TAMBOR-CILINDRO 75MM CON 4 LLAVES COMPUTARIZADAS DUO DICO",
    "brand": "DUODICO",
    "price": 6827.52
  },
  {
    "category": "Cerradura",
    "code": "DD32",
    "description": "CERRADURA H51 DUO DICO SIN TAMBOR",
    "brand": "DUODICO",
    "price": 9935.63
  },
  {
    "category": "Cerradura",
    "code": "DD32C",
    "description": "CERROJO PARA PUERTA DE ABRIR EURO",
    "brand": "DUODICO",
    "price": 13324.5
  },
  {
    "category": "Cerradura",
    "code": "DD32T",
    "description": "JUEGO DE 2 TAMBORES MISMA COMBINACION (5 LLAVES)",
    "brand": "DUODICO",
    "price": 13456.8
  },
  {
    "category": "Cerradura",
    "code": "DD3501",
    "description": "TAMBOR CILINDRO 30X40 PARA MODENA",
    "brand": "DUODICO",
    "price": 8983.17
  },
  {
    "category": "Cerradura",
    "code": "DD3701",
    "description": "H51 CERRADURA PARFAYT SIN TAMBOR",
    "brand": "DUODICO",
    "price": 9349.2
  },
  {
    "category": "Cierre Centrales",
    "code": "12/306B",
    "description": "1070 PLASTICO X50 BLANCO",
    "brand": "NACIONAL",
    "price": 56493.74
  },
  {
    "category": "Cierre Centrales",
    "code": "12/306N",
    "description": "1070 PLASTICO X50 NEGRO",
    "brand": "NACIONAL",
    "price": 53333.27
  },
  {
    "category": "Cierre Centrales",
    "code": "21/0411",
    "description": "LZ TIRADOR ALUMINIO COLOR BLANCO AXAL/30",
    "brand": "AXAL",
    "price": 942.63
  },
  {
    "category": "Cierre Centrales",
    "code": "21/0412",
    "description": "LZ TIRADOR ALUMINIO COLOR NEGRO AXAL/30",
    "brand": "AXAL",
    "price": 942.63
  },
  {
    "category": "Cierre Centrales",
    "code": "13/CH1042B",
    "description": "1042 CIERRE CENTRAL-BLANCO (20)",
    "brand": "CHAMICAL",
    "price": 6644.9
  },
  {
    "category": "Cierre Centrales",
    "code": "13/CH1042N",
    "description": "1042 CIERRE CENTRAL-NEGRO (20)",
    "brand": "CHAMICAL",
    "price": 6644.9
  },
  {
    "category": "Cierre Centrales",
    "code": "13/CH1070B",
    "description": "1070 CHAMICAL-BLANCO (50)",
    "brand": "CHAMICAL",
    "price": 2317.9
  },
  {
    "category": "Cierre Centrales",
    "code": "13/CH1070N",
    "description": "1070 CHAMICAL-NEGRO (50)",
    "brand": "CHAMICAL",
    "price": 2317.9
  },
  {
    "category": "Cierre Centrales",
    "code": "13/CH1088B",
    "description": "1088 CIERRE CENTRAL-BLANCO (25)",
    "brand": "CHAMICAL",
    "price": 3955.14
  },
  {
    "category": "Cierre Centrales",
    "code": "13/CH1088N",
    "description": "1088 CIERRE CENTRAL-NEGRO (25)",
    "brand": "CHAMICAL",
    "price": 3955.14
  },
  {
    "category": "Cierre Centrales",
    "code": "13/CH1099B",
    "description": "1099 CIERRE CENTRAL-BLANCO (25)",
    "brand": "CHAMICAL",
    "price": 3177.15
  },
  {
    "category": "Cierre Centrales",
    "code": "13/CH1099N",
    "description": "1099 CIERRE CENTRAL-NEGRO (25)",
    "brand": "CHAMICAL",
    "price": 3177.15
  },
  {
    "category": "Cierre Centrales",
    "code": "6/297",
    "description": "CIERRE CENTRAL JULIETA X 20 COLOR NEGRO",
    "brand": "DØN",
    "price": 23898.77
  },
  {
    "category": "Cierre Centrales",
    "code": "6/297B",
    "description": "CIERRE CENTRAL JULIETA X 20 COLOR BLANCO",
    "brand": "DØN",
    "price": 23898.77
  },
  {
    "category": "Cierre Centrales",
    "code": "DD12",
    "description": "PASADOR PLASTICO TIPO CHINGOLO NEGRO GRANDE",
    "brand": "DUODICO",
    "price": 1386.0
  },
  {
    "category": "Cierre Centrales",
    "code": "DD13",
    "description": "PASADOR PLASTICO TIPO CHINGOLO NEGRO PEQUEÑO",
    "brand": "DUODICO",
    "price": 1088.64
  },
  {
    "category": "Cierre Centrales",
    "code": "DD30B",
    "description": "CIERRE APPLY COLOR BLANCO",
    "brand": "DUODICO",
    "price": 2147.42
  },
  {
    "category": "Cierre Centrales",
    "code": "DD30N",
    "description": "CIERRE APPLY COLOR NEGRO",
    "brand": "DUODICO",
    "price": 2147.42
  },
  {
    "category": "Cierre Centrales",
    "code": "DD31B",
    "description": "CIERRE APPLY CON LLAVE BLANCO PERNO 7CM",
    "brand": "DUODICO",
    "price": 4468.46
  },
  {
    "category": "Cierre Centrales",
    "code": "DD31N",
    "description": "CIERRE APPLY CON LLAVE NEGRO PERNO 7CM",
    "brand": "DUODICO",
    "price": 4468.46
  },
  {
    "category": "Cierre Centrales",
    "code": "DD3505B",
    "description": "H90 CIERRE CON PUENTE BLANCO",
    "brand": "DUODICO",
    "price": 1809.18
  },
  {
    "category": "Cierre Centrales",
    "code": "DD3505W",
    "description": "H90 CIERRE CON PUENTE BLANCO",
    "brand": "DUODICO",
    "price": 1791.72
  },
  {
    "category": "Cierre Centrales",
    "code": "14/X90732",
    "description": "PZ FUMACA ZAMAK NEGRO",
    "brand": "FUMACA",
    "price": 2268.34
  },
  {
    "category": "Cierre Centrales",
    "code": "14/X90733",
    "description": "PZ FUMACA ZAMAK BLANCO",
    "brand": "FUMACA",
    "price": 2268.34
  },
  {
    "category": "Cierre Centrales",
    "code": "DD2812B",
    "description": "H52 CIERRE BANDEROLA MODENA COLOR BLANCO",
    "brand": "DUODICO",
    "price": 3742.2
  },
  {
    "category": "Cierre Centrales",
    "code": "DD2812N",
    "description": "H52 CIERRE BANDEROLA MODENA COLOR NEGRO",
    "brand": "DUODICO",
    "price": 3742.2
  },
  {
    "category": "Cierre Lateral",
    "code": "3/FA-230611B",
    "description": "MANIJA BLANCA + CIERRE BI PUNTO A30",
    "brand": "BRONZEN",
    "price": 17104.57
  },
  {
    "category": "Cierre Lateral",
    "code": "3/FA-230611N",
    "description": "MANIJA NEGRA+CIERRE BI PUNTO A30",
    "brand": "BRONZEN",
    "price": 17104.57
  },
  {
    "category": "Cierre Lateral",
    "code": "13/CH1501B",
    "description": "1501 CIERRE LATERAL BLANCO LINEA A30 (12)",
    "brand": "CHAMICAL",
    "price": 14347.86
  },
  {
    "category": "Cierre Lateral",
    "code": "13/CH1501N",
    "description": "1501 CIERRE LATERAL NEGRO LINEA A30 (12)",
    "brand": "CHAMICAL",
    "price": 14347.86
  },
  {
    "category": "Cierre Lateral",
    "code": "6/131",
    "description": "CIERRE H101 IMPERIO ALUMINIO NEGRO AUTOMATICO (A30) S/KIT",
    "brand": "DØN",
    "price": 3392.62
  },
  {
    "category": "Cierre Lateral",
    "code": "6/131M",
    "description": "CIERRE H101 IMPERIO ALUMINIO NEGRO MANUAL (A30) S/KIT",
    "brand": "DØN",
    "price": 3392.62
  },
  {
    "category": "Cierre Lateral",
    "code": "6/132",
    "description": "CIERRE H101 IMPERIO ALUMINIO BLANCO AUTOMATICO (A30) S/KIT",
    "brand": "DØN",
    "price": 3392.62
  },
  {
    "category": "Cierre Lateral",
    "code": "6/132M",
    "description": "CIERRE H101 IMPERIO ALUMINIO BLANCO MANUAL (A30) S/KIT",
    "brand": "DØN",
    "price": 3392.62
  },
  {
    "category": "Cierre Lateral",
    "code": "6/133",
    "description": "KIT PARA CIERRE LATERAL MODENA 90",
    "brand": "DØN",
    "price": 990.09
  },
  {
    "category": "Cierre Lateral",
    "code": "6/134",
    "description": "KIT PARA CIERRE LATERAL MODENA 45",
    "brand": "DØN",
    "price": 1104.32
  },
  {
    "category": "Cierre Lateral",
    "code": "6/135",
    "description": "KIT PARA CIERRE LATERAL A30",
    "brand": "DØN",
    "price": 1104.32
  },
  {
    "category": "Cierre Lateral",
    "code": "6/137",
    "description": "CIERRE LATERAL IMPERIO- ALUMINIO COLOR NEGRO AUTOMATICO S/KIT",
    "brand": "DØN",
    "price": 3226.34
  },
  {
    "category": "Cierre Lateral",
    "code": "6/137M",
    "description": "CIERRE LATERAL IMPERIO- ALUMINIO COLOR NEGRO MANUAL S/KIT",
    "brand": "DØN",
    "price": 3226.34
  },
  {
    "category": "Cierre Lateral",
    "code": "6/138",
    "description": "CIERRE LATERAL IMPERIO- ALUMINIO COLOR BLANCO AUTOMATICO S/KIT",
    "brand": "DØN",
    "price": 3226.34
  },
  {
    "category": "Cierre Lateral",
    "code": "6/138M",
    "description": "CIERRE LATERAL IMPERIO- ALUMINIO COLOR BLANCO MANUAL S/KIT",
    "brand": "DØN",
    "price": 3226.34
  },
  {
    "category": "Cierre Lateral",
    "code": "6/335B",
    "description": "BIPUNTO MANIJA A/30 -(BLANCO)",
    "brand": "DØN",
    "price": 29246.77
  },
  {
    "category": "Cierre Lateral",
    "code": "6/335N",
    "description": "BIPUNTO MANIJA A/30 - (NEGRO)",
    "brand": "DØN",
    "price": 29246.77
  },
  {
    "category": "Cierre Lateral",
    "code": "5/HGHH102-",
    "description": "MECANISMO BI PUNTO PARA A30/M45 CON KIT",
    "brand": "SNSHINE",
    "price": 11427.58
  },
  {
    "category": "Cierre Lateral",
    "code": "18/24",
    "description": "MEC-060 P/VICTORIA CORTO (400MM) A-30 TANIT",
    "brand": "TANIT",
    "price": 24226.2
  },
  {
    "category": "Cierre Lateral",
    "code": "18/25",
    "description": "KIT-110 P/VICTORIA A-30 TANIT",
    "brand": "TANIT",
    "price": 5709.82
  },
  {
    "category": "Cierre Lateral",
    "code": "18/26",
    "description": "HA-08 VICTORIA BLANCO TANIT",
    "brand": "TANIT",
    "price": 22431.44
  },
  {
    "category": "Cierre Lateral",
    "code": "18/27",
    "description": "HA-08 VICTORIA NEGRO TANIT",
    "brand": "TANIT",
    "price": 22431.44
  },
  {
    "category": "Cierre Lateral",
    "code": "7/20019",
    "description": "CUBETA DEDAL MOSQ. BLANCA X1",
    "brand": "NACIONAL",
    "price": 153.78
  },
  {
    "category": "Cierre Lateral",
    "code": "7/20020",
    "description": "CUBETA DEDAL MOSQ. NEGRA X1",
    "brand": "NACIONAL",
    "price": 153.78
  },
  {
    "category": "Cierre Lateral",
    "code": "7/20041",
    "description": "CUBETA GRANDE MOSQ NEGRA X1",
    "brand": "NACIONAL",
    "price": 119.2
  },
  {
    "category": "Cierre Lateral",
    "code": "7/20042",
    "description": "CUBETA GRANDE MOSQ BLANCA X1",
    "brand": "NACIONAL",
    "price": 119.2
  },
  {
    "category": "Cierre Lateral",
    "code": "DD26401",
    "description": "MECANISMO INT. BI PUNTO MODENA 90 DUO DICO",
    "brand": "DUODICO",
    "price": 6672.2
  },
  {
    "category": "Cierre Lateral",
    "code": "DD264021B",
    "description": "MANIJA PARA BIPUNTO CUADRADA BLANCO DUO DICO",
    "brand": "DUODICO",
    "price": 10902.28
  },
  {
    "category": "Cierre Lateral",
    "code": "DD264021N",
    "description": "MANIJA PARA BIPUNTO CUADRADA NEGRO DUO DICO",
    "brand": "DUODICO",
    "price": 10902.28
  },
  {
    "category": "Cierre Lateral",
    "code": "DD26402B",
    "description": "MANIJA PARA BIPUNTO REDONDO BLANCO DUO DICO",
    "brand": "DUODICO",
    "price": 11212.74
  },
  {
    "category": "Cierre Lateral",
    "code": "DD26402N",
    "description": "MANIJA PARA BIPUNTO REDONDO NEGRO DUO DICO",
    "brand": "DUODICO",
    "price": 11212.74
  },
  {
    "category": "Cierre Lateral",
    "code": "DD26310B",
    "description": "CIERRE DE ARRIMAR EXTERNO C/LLAVE BLANCO",
    "brand": "DUODICO",
    "price": 52853.85
  },
  {
    "category": "Cierre Lateral",
    "code": "DD26310N",
    "description": "CIERRE DE ARRIMAR EXTERNO C/LLAVE NEGRO",
    "brand": "DUODICO",
    "price": 52853.85
  },
  {
    "category": "Cierre Lateral",
    "code": "12/H56B",
    "description": "CIERRE ENCLIPTADO MODENA 90 BLANCO C/KIT",
    "brand": "NACIONAL",
    "price": 3043.4
  },
  {
    "category": "Cierre Lateral",
    "code": "12/H56N",
    "description": "CIERRE ENCLIPTADO MODENA 90 NEGRO C/KIT",
    "brand": "NACIONAL",
    "price": 3043.4
  },
  {
    "category": "Cierre Lateral",
    "code": "20/018",
    "description": "KIT MODENA 90 ZAMAC",
    "brand": "NACIONAL",
    "price": 899.64
  },
  {
    "category": "Cierre Lateral",
    "code": "20/07",
    "description": "H57 CIERRE MASTER ALUM NEGRO MANUAL",
    "brand": "NACIONAL",
    "price": 2748.9
  },
  {
    "category": "Cierre Lateral",
    "code": "20/343",
    "description": "H57 CIERRE MASTER ALUM BLANCO AUTO",
    "brand": "NACIONAL",
    "price": 2552.55
  },
  {
    "category": "Cierre Lateral",
    "code": "20/347",
    "description": "KIT MODENA 90 NEW ECO",
    "brand": "NACIONAL",
    "price": 535.5
  },
  {
    "category": "Cierre Lateral",
    "code": "20/537",
    "description": "KIT MODENA 45 NEW",
    "brand": "NACIONAL",
    "price": 999.6
  },
  {
    "category": "Cierre Lateral",
    "code": "20/8",
    "description": "H57 CIERRE MASTER ALUM BLANCO MANUAL",
    "brand": "NACIONAL",
    "price": 2748.9
  },
  {
    "category": "Cierre Lateral",
    "code": "20/9",
    "description": "H57 CIERRE MASTER ALUM NEGRO AUTO",
    "brand": "NACIONAL",
    "price": 2748.9
  },
  {
    "category": "Cierre Lateral",
    "code": "21/2061",
    "description": "CUBETA PERF N* 53 BLANCO AA464 AXAL/100",
    "brand": "AXAL",
    "price": 317.1
  },
  {
    "category": "Cierre Lateral",
    "code": "21/2062",
    "description": "CUBETA PERFIL N 53 NEGRA AA464 AXAL/100",
    "brand": "AXAL",
    "price": 317.1
  },
  {
    "category": "Cierre Lateral",
    "code": "13/CH1308B",
    "description": "1308 CIERRE LATERAL BLANCO LINEA HERRERO (12)",
    "brand": "CHAMICAL",
    "price": 10508.13
  },
  {
    "category": "Cierre Lateral",
    "code": "13/CH1308N",
    "description": "1308 CIERRE LATERAL NEGRO LINEA HERRERO (12)",
    "brand": "CHAMICAL",
    "price": 10508.13
  },
  {
    "category": "Cierre Lateral",
    "code": "6/250",
    "description": "KIT HERRERO PARA CIERRE LATERAL",
    "brand": "DØN",
    "price": 990.09
  },
  {
    "category": "Cierre Lateral",
    "code": "7/20022",
    "description": "MANIJA TIRADORA BLANCA TIPO L X 100 UNID",
    "brand": "NACIONAL",
    "price": 20835.28
  },
  {
    "category": "Cierre Lateral",
    "code": "7/20023",
    "description": "MANIJA TIRADORA NEGRA TIPO L X 100 UNID",
    "brand": "NACIONAL",
    "price": 20835.28
  },
  {
    "category": "Cierre Lateral",
    "code": "18/20",
    "description": "KIT-100 P/VICTORIA (M.EL TALAR) TANIT",
    "brand": "TANIT",
    "price": 17998.48
  },
  {
    "category": "Cierre Lateral",
    "code": "13/CH1408B",
    "description": "1408 CIERRE LATERAL BLANCO LINEA MODENA 45 (12)",
    "brand": "CHAMICAL",
    "price": 11635.23
  },
  {
    "category": "Cierre Lateral",
    "code": "13/CH1408N",
    "description": "1408 CIERRE LATERAL NEGRO LINEA MODENA 45 (12)",
    "brand": "CHAMICAL",
    "price": 11635.23
  },
  {
    "category": "Cierre Lateral",
    "code": "6/266B",
    "description": "BIPUNTO MANIJA MULTI LINEA BLANCO",
    "brand": "DØN",
    "price": 27262.16
  },
  {
    "category": "Cierre Lateral",
    "code": "6/266N",
    "description": "BIPUNTO MANIJA MULTI LINEA NEGRO",
    "brand": "DØN",
    "price": 27262.16
  },
  {
    "category": "Cierre Lateral",
    "code": "6/334B",
    "description": "BIPUNTO MANIJA MODENA 45 BLANCO",
    "brand": "DØN",
    "price": 26886.13
  },
  {
    "category": "Cierre Lateral",
    "code": "6/334N",
    "description": "BIPUNTO MANIJA MODENA 45 NEGRO",
    "brand": "DØN",
    "price": 26886.13
  },
  {
    "category": "Cierre Lateral",
    "code": "5/HCGH5645",
    "description": "CIERRE LATERAL MODENA 45 CON KIT BLANCO",
    "brand": "SNSHINE",
    "price": 4351.07
  },
  {
    "category": "Cierre Lateral",
    "code": "5/HCGH5645",
    "description": "CIERRE LATERAL MODENA 45 CON KIT NEGRO",
    "brand": "SNSHINE",
    "price": 4351.09
  },
  {
    "category": "Cierre Lateral",
    "code": "18/12",
    "description": "MEC-066 P/VICTORIA 600MM TANIT",
    "brand": "TANIT",
    "price": 35531.38
  },
  {
    "category": "Cierre Lateral",
    "code": "18/33",
    "description": "KIT-181 P/MEC-081 TANIT",
    "brand": "TANIT",
    "price": 9727.19
  },
  {
    "category": "Cierre Lateral",
    "code": "18/34",
    "description": "MEC - 081 X1J TANIT",
    "brand": "TANIT",
    "price": 19380.76
  },
  {
    "category": "Cierre Lateral",
    "code": "18/4304",
    "description": "H-86 NUOVA FIJ FRONTAL NEG TANIT",
    "brand": "TANIT",
    "price": 25123.2
  },
  {
    "category": "Cierre Lateral",
    "code": "18/4305",
    "description": "H-86 NUOVA FIJ FRONTAL BCO TANIT",
    "brand": "TANIT",
    "price": 25123.2
  },
  {
    "category": "Cierre Lateral",
    "code": "3/FA-230610",
    "description": "MANIJA NEGRA + CIERRE BI PUNTO MODENA 90",
    "brand": "BRONZEN",
    "price": 15370.94
  },
  {
    "category": "Cierre Lateral",
    "code": "3/FA-23610B",
    "description": "MANIJA BLANCA +CIERRE BI PUNTO MODENA 90",
    "brand": "BRONZEN",
    "price": 15370.94
  },
  {
    "category": "Cierre Lateral",
    "code": "3/FA-240-B",
    "description": "CIERRE LATERAL DE ARRIME C/LLAVE BLANCO",
    "brand": "BRONZEN",
    "price": 72880.29
  },
  {
    "category": "Cierre Lateral",
    "code": "3/FA-240-N",
    "description": "CIERRE LATERAL DE ARRIME CON LLAVE NEGRO",
    "brand": "BRONZEN",
    "price": 72880.29
  },
  {
    "category": "Cierre Lateral",
    "code": "13/CH1615B",
    "description": "1615 CIERRE LATERAL BLANCO LINEA MODENA 90 (12)",
    "brand": "CHAMICAL",
    "price": 11071.94
  },
  {
    "category": "Cierre Lateral",
    "code": "13/CH1615N",
    "description": "1615 CIERRE LATERAL NEGRO LINEA MODENA 90 (12)",
    "brand": "CHAMICAL",
    "price": 11071.94
  },
  {
    "category": "Cierre Lateral",
    "code": "6/265B",
    "description": "BIPUNTO MANIJA MODENA 90 BLANCO",
    "brand": "DØN",
    "price": 24838.84
  },
  {
    "category": "Cierre Lateral",
    "code": "6/265N",
    "description": "BIPUNTO MANIJA MODENA 90 NEGRO",
    "brand": "DØN",
    "price": 24838.84
  },
  {
    "category": "Cierre Lateral",
    "code": "6/318",
    "description": "CIERRE IMPERIO CLIP NEGRO AUTOMATICO S/KIT",
    "brand": "DØN",
    "price": 3208.73
  },
  {
    "category": "Cierre Lateral",
    "code": "6/318M",
    "description": "CIERRE IMPERIO CLIP NEGRO MANUAL S/KIT",
    "brand": "DØN",
    "price": 3208.73
  },
  {
    "category": "Cierre Lateral",
    "code": "6/319",
    "description": "CIERRE IMPERIO CLIP BLANCO AUTOMATICO S/KIT",
    "brand": "DØN",
    "price": 3208.73
  },
  {
    "category": "Cierre Lateral",
    "code": "6/319M",
    "description": "CIERRE IMPERIO CLIP BLANCO MANUAL S/KIT",
    "brand": "DØN",
    "price": 3208.73
  },
  {
    "category": "Cierre Lateral",
    "code": "DD2525N",
    "description": "H89 MANIJON TIRADOR PARA CORREDIZA NEGRO 20CM",
    "brand": "DUODICO",
    "price": 5161.46
  },
  {
    "category": "Cierre Lateral",
    "code": "14/X972332R3",
    "description": "CIERRE LAT H55 C/CERR NEGRO C/KIT MODENA",
    "brand": "FUMACA",
    "price": 11936.74
  },
  {
    "category": "Cierre Lateral",
    "code": "14/X97233R3",
    "description": "CIERRE LAT H55 C/CERR BLANCO C/KIT MODENA",
    "brand": "FUMACA",
    "price": 11936.74
  },
  {
    "category": "Cierre Lateral",
    "code": "5/H102-90B",
    "description": "BI PUNTO MODENA 90 +MANIJA CHICA BLANCO",
    "brand": "SNSHINE",
    "price": 13857.58
  },
  {
    "category": "Cierre Lateral",
    "code": "5/H102-90N",
    "description": "BI PUNTO MODENA 90 + MANIJA CHICA NEGRO",
    "brand": "SNSHINE",
    "price": 13857.58
  },
  {
    "category": "Cierre Lateral",
    "code": "5/HCGH5690",
    "description": "CIERRE LATERAL MODENA 90 CON KIT BLANCO",
    "brand": "SNSHINE",
    "price": 4351.07
  },
  {
    "category": "Cierre Lateral",
    "code": "5/HCGH5690",
    "description": "CIERRE LATERAL MODENA 90 CON KIT NEGRO",
    "brand": "SNSHINE",
    "price": 4351.07
  },
  {
    "category": "Cierre Lateral",
    "code": "5/HGH50LLB",
    "description": "MANIJA CON LLAVE PARA BI PUNTO BLANCA",
    "brand": "SNSHINE",
    "price": 12933.73
  },
  {
    "category": "Cierre Lateral",
    "code": "5/HGH50LLN",
    "description": "MANIJA CON LLAVE PARA BI PUNTO NEGRO",
    "brand": "SNSHINE",
    "price": 12933.73
  },
  {
    "category": "Cierre Lateral",
    "code": "5/HGHH102-9",
    "description": "MECANISMO BI PUNTO MODENA 90",
    "brand": "SNSHINE",
    "price": 9893.97
  },
  {
    "category": "Cierre Lateral",
    "code": "5/HMBPGN",
    "description": "MANIJA GRANDE PARA BI PUNTO NEGRO",
    "brand": "SNSHINE",
    "price": 9252.03
  },
  {
    "category": "Cierre Lateral",
    "code": "5/HMGBPGB",
    "description": "MANIJA GRANDE PARA BI PUNTO BLANCA",
    "brand": "SNSHINE",
    "price": 9252.05
  },
  {
    "category": "Cierre Lateral",
    "code": "5/HMGBPSTB",
    "description": "MANIJA STANDARD PARA BI PUNTO BLANCO",
    "brand": "SNSHINE",
    "price": 4245.09
  },
  {
    "category": "Cierre Lateral",
    "code": "5/HMGBPSTN",
    "description": "MANIJA STANDARD PARA BI PUNTO NEGRO",
    "brand": "SNSHINE",
    "price": 4245.09
  },
  {
    "category": "Cierre Lateral",
    "code": "18/21",
    "description": "MEC-075 MODENA TANIT",
    "brand": "TANIT",
    "price": 17586.24
  },
  {
    "category": "Cierre Lateral",
    "code": "18/22",
    "description": "HA-05 VICTORIA BLANCO (P/MECO75) X1 J TANIT",
    "brand": "TANIT",
    "price": 18609.11
  },
  {
    "category": "Cierre Lateral",
    "code": "18/23",
    "description": "HA-05 VICTORIA NEGRO (P/MECO75) X1 J TANIT",
    "brand": "TANIT",
    "price": 18609.11
  },
  {
    "category": "Cierre Lateral",
    "code": "18/6",
    "description": "CUBETA P/CIERRE MILANO NEGRO X1 TANIT",
    "brand": "TANIT",
    "price": 7763.34
  },
  {
    "category": "Cierre Lateral",
    "code": "18/7",
    "description": "CUBETA P/CIERRE MILANO BLANCO X1 TANIT",
    "brand": "TANIT",
    "price": 7763.34
  },
  {
    "category": "Cierre Lateral",
    "code": "18/8",
    "description": "CIERRE MILANO ALUM BLANCO AUT X1 TANIT",
    "brand": "TANIT",
    "price": 6224.46
  },
  {
    "category": "Cierre Lateral",
    "code": "18/9",
    "description": "CIERRE MILANO ALUM NEGRO AUT X1 TANIT",
    "brand": "TANIT",
    "price": 6224.46
  },
  {
    "category": "Escuadras",
    "code": "21/3083",
    "description": "E83 ESCUADRA A30 NEW 8MM X1 /100 AXAL",
    "brand": "AXAL",
    "price": 1671.59
  },
  {
    "category": "Escuadras",
    "code": "21/3255",
    "description": "E83 ESCUADRA/AA255 10MM X1 /100 AXAL",
    "brand": "AXAL",
    "price": 1733.49
  },
  {
    "category": "Escuadras",
    "code": "13/CH5066",
    "description": "5066 ESCUADRA P/TAPA PREMARCO (200UN)",
    "brand": "CHAMICAL",
    "price": 140.97
  },
  {
    "category": "Escuadras",
    "code": "12/C25",
    "description": "E83 ESCUADRA ALUMINIO TETON 10MM",
    "brand": "NACIONAL",
    "price": 1366.12
  },
  {
    "category": "Escuadras",
    "code": "12/C26",
    "description": "E83 ESCUADRA ALUMINO TETON 8MM",
    "brand": "NACIONAL",
    "price": 1366.12
  },
  {
    "category": "Escuadras",
    "code": "4/7A",
    "description": "E78 ESCUADRA PREMARCO PLASTICA A30 X50",
    "brand": "NACIONAL",
    "price": 7311.04
  },
  {
    "category": "Escuadras",
    "code": "21/2073",
    "description": "E73 ESC. PLASTICA P/MOSQUITERO/100",
    "brand": "AXAL",
    "price": 18293.76
  },
  {
    "category": "Escuadras",
    "code": "8/M112",
    "description": "E73 ESCUADRA MOSQ MODENA ALUMINIO X100",
    "brand": "NACIONAL",
    "price": 41456.81
  },
  {
    "category": "Escuadras",
    "code": "8/M113",
    "description": "E78 ESCUADRA PREMARCO A30 ALUMINIO X 100",
    "brand": "NACIONAL",
    "price": 42036.64
  },
  {
    "category": "Escuadras",
    "code": "8/M100",
    "description": "PARTE A LIVIANA 70,5 ALUMINIO X100",
    "brand": "NACIONAL",
    "price": 38329.94
  },
  {
    "category": "Escuadras",
    "code": "8/M101",
    "description": "PARTE A PESADA 70,5 ALUMINOX100",
    "brand": "NACIONAL",
    "price": 66612.63
  },
  {
    "category": "Escuadras",
    "code": "8/M102",
    "description": "PARTE B TUBULAR ALUMINIO X100",
    "brand": "NACIONAL",
    "price": 22064.38
  },
  {
    "category": "Escuadras",
    "code": "8/M103",
    "description": "PARTE C ALUMINIO 28MM X100",
    "brand": "NACIONAL",
    "price": 38637.0
  },
  {
    "category": "Escuadras",
    "code": "8/M104",
    "description": "ESCUADRA ESTRIADA 4MM X100",
    "brand": "NACIONAL",
    "price": 31455.86
  },
  {
    "category": "Escuadras",
    "code": "8/M105",
    "description": "ESCUADRA ESTRIADA 5MM X100",
    "brand": "NACIONAL",
    "price": 31455.86
  },
  {
    "category": "Escuadras",
    "code": "8/M106",
    "description": "ESCUADRA ESTRIADA 7MM X50",
    "brand": "NACIONAL",
    "price": 14721.97
  },
  {
    "category": "Escuadras",
    "code": "8/M115",
    "description": "GRAMPA HIERRO PARA LINEA HERRERO (100)",
    "brand": "NACIONAL",
    "price": 17255.0
  },
  {
    "category": "Escuadras",
    "code": "16/03",
    "description": "E69 PLASTICA X1",
    "brand": "NACIONAL",
    "price": 191.6
  },
  {
    "category": "Escuadras",
    "code": "16/F1",
    "description": "E69 ALUMINO",
    "brand": "NACIONAL",
    "price": 1132.88
  },
  {
    "category": "Escuadras",
    "code": "8/M107",
    "description": "GRAMPA MODENA S09 ALUMINIO X100",
    "brand": "NACIONAL",
    "price": 16352.81
  },
  {
    "category": "Escuadras",
    "code": "8/M108",
    "description": "E68 ESCUADRA PREMARCO ALUMINIO X100",
    "brand": "NACIONAL",
    "price": 30046.13
  },
  {
    "category": "Escuadras",
    "code": "8/M109",
    "description": "E67 ESCUADRA SUPLEMENTARIA ALUMINIO X40",
    "brand": "NACIONAL",
    "price": 34580.25
  },
  {
    "category": "Escuadras",
    "code": "8/M1091",
    "description": "E67 X1",
    "brand": "NACIONAL",
    "price": 846.99
  },
  {
    "category": "Escuadras",
    "code": "8/M110",
    "description": "E80 ESCUADRA SUPLEMENTARIA A30 ALUMINIO X40",
    "brand": "NACIONAL",
    "price": 40102.34
  },
  {
    "category": "Escuadras",
    "code": "8/M111",
    "description": "E100 ESCUADRA SUPLEMENTARIA ALUMINIO X40",
    "brand": "NACIONAL",
    "price": 33245.21
  },
  {
    "category": "Escuadras",
    "code": "8/M114",
    "description": "GRAMPA MODENA S09 CHAPA (100)",
    "brand": "NACIONAL",
    "price": 16065.0
  },
  {
    "category": "Escuadras",
    "code": "21/0060",
    "description": "ABA TRAVESAÑO PAÑO FIJO /50 AXAL",
    "brand": "AXAL",
    "price": 57871.8
  },
  {
    "category": "Escuadras",
    "code": "21/0107",
    "description": "PARTE B ESC P/MOSQUIT Nº5 AXAL",
    "brand": "AXAL",
    "price": 26900.48
  },
  {
    "category": "Escuadras",
    "code": "21/1107",
    "description": "B ESC. MOSQUIT P/PUNZON 10.7MM/100 AXAL",
    "brand": "AXAL",
    "price": 27805.97
  },
  {
    "category": "Escuadras",
    "code": "21/1110",
    "description": "B ESC. MOSQUIT P/PUNZO 11MM /100 AXAL",
    "brand": "AXAL",
    "price": 29823.65
  },
  {
    "category": "Escuadras",
    "code": "21/1115",
    "description": "B ESC. MOSQUIT P/PUNZO 11.5MM/100 AXAL",
    "brand": "AXAL",
    "price": 30989.59
  },
  {
    "category": "Escuadras",
    "code": "21/1690",
    "description": "ESCUADRA PERFIL 690 AA543 42MM/50 AXAL",
    "brand": "AXAL",
    "price": 1507.52
  },
  {
    "category": "Escuadras",
    "code": "21/2405",
    "description": "CON405/AA315 ESCUADRA 36MM /100 AXAL",
    "brand": "AXAL",
    "price": 196497.85
  },
  {
    "category": "Escuadras",
    "code": "21/3100",
    "description": "E100 CON TETON PERFIL BARNABA /100 AXAL",
    "brand": "AXAL",
    "price": 1783.38
  },
  {
    "category": "Escuadras",
    "code": "21/5401",
    "description": "9540-0 KIT BARANDA ALCEMAR BLANCA AXAL",
    "brand": "AXAL",
    "price": 28397.52
  },
  {
    "category": "Escuadras",
    "code": "21/5402",
    "description": "9540-0 KIT BARANDA ALCEMAR NEG AXAL",
    "brand": "AXAL",
    "price": 28400.89
  },
  {
    "category": "Escuadras",
    "code": "21/9403",
    "description": "E08/9403 ESCUADRA LINEA AS /100 AXAL",
    "brand": "AXAL",
    "price": 1820.04
  },
  {
    "category": "Escuadras",
    "code": "12/C31",
    "description": "PARTE B X100 NYLON",
    "brand": "NACIONAL",
    "price": 6619.62
  },
  {
    "category": "Escuadras",
    "code": "16/66",
    "description": "PARTE A PLASTICA 70,5MM X100 HERRERO",
    "brand": "NACIONAL",
    "price": 16493.4
  },
  {
    "category": "Escuadras",
    "code": "16/661",
    "description": "PARTE A PLASTICA 80MM X100 AIREADOR",
    "brand": "NACIONAL",
    "price": 20825.0
  },
  {
    "category": "Escuadras",
    "code": "18/36",
    "description": "ESC. P/PERFIL 690 X50 (TA-E02) TANIT",
    "brand": "TANIT",
    "price": 89230.57
  },
  {
    "category": "Escuadras",
    "code": "21/2071",
    "description": "E71 ESCUADRA TRAVEZAÑO ANGOSTO/20 AXAL",
    "brand": "AXAL",
    "price": 32813.12
  },
  {
    "category": "Escuadras",
    "code": "21/2097",
    "description": "CON359/E97/AA256 ESCUADRA HOJA X1 AXAL",
    "brand": "AXAL",
    "price": 1493.2
  },
  {
    "category": "Escuadras",
    "code": "6/58",
    "description": "E98 BAJA MOD 45 X200",
    "brand": "DØN",
    "price": 5336.07
  },
  {
    "category": "Escuadras",
    "code": "6/59",
    "description": "E98 MEDIANA X200",
    "brand": "DØN",
    "price": 5336.07
  },
  {
    "category": "Escuadras",
    "code": "6/60",
    "description": "E98 ALTA ROTONDA X200",
    "brand": "DØN",
    "price": 6669.57
  },
  {
    "category": "Escuadras",
    "code": "18/1333",
    "description": "E-98 PROFUNDA X100 TANIT",
    "brand": "TANIT",
    "price": 13912.32
  },
  {
    "category": "Escuadras",
    "code": "18/141",
    "description": "E-98 X100 TANIT TANIT",
    "brand": "TANIT",
    "price": 5993.68
  },
  {
    "category": "Escuadras",
    "code": "18/19",
    "description": "AA-008 / ME-308 X100 TANIT",
    "brand": "TANIT",
    "price": 92138.17
  },
  {
    "category": "Escuadras",
    "code": "18/5021",
    "description": "E71 X20 TANIT",
    "brand": "TANIT",
    "price": 27481.45
  },
  {
    "category": "Escuadras",
    "code": "18/5022",
    "description": "E72/84 X20 TANIT",
    "brand": "TANIT",
    "price": 34952.27
  },
  {
    "category": "Escuadras",
    "code": "21/2069",
    "description": "E69 AXAL X 1 AXAL /100",
    "brand": "AXAL",
    "price": 1519.62
  },
  {
    "category": "Escuadras",
    "code": "21/2070",
    "description": "E70 AXAL X1 AXAL /50",
    "brand": "AXAL",
    "price": 1838.65
  },
  {
    "category": "Escuadras",
    "code": "21/3062",
    "description": "E62/AA842 ESCUADRA ALINEAMIENTO /100 AXAL",
    "brand": "AXAL",
    "price": 26947.97
  },
  {
    "category": "Escuadras",
    "code": "6/150",
    "description": "E66 X100",
    "brand": "DØN",
    "price": 4001.54
  },
  {
    "category": "Escuadras",
    "code": "12/C21",
    "description": "AA107 ESC ALINEAMIENTO X100",
    "brand": "NACIONAL",
    "price": 13611.09
  },
  {
    "category": "Escuadras",
    "code": "12/C22",
    "description": "E62 ESCUADRA ALINEAMIENTO X 100",
    "brand": "NACIONAL",
    "price": 22034.96
  },
  {
    "category": "Escuadras",
    "code": "12/C24",
    "description": "E70 ESCUADRA ALUMINIO",
    "brand": "NACIONAL",
    "price": 1371.78
  },
  {
    "category": "Escuadras",
    "code": "12/C27",
    "description": "E97 ESCUADRA ALUMINIO",
    "brand": "NACIONAL",
    "price": 1366.12
  },
  {
    "category": "Escuadras",
    "code": "4/6A",
    "description": "E68 ESCUADRA PREMARCO MODENA PLASTICA X100",
    "brand": "NACIONAL",
    "price": 8583.36
  },
  {
    "category": "Escuadras",
    "code": "4/8A",
    "description": "RIENDA PARA PREMARCO X50",
    "brand": "NACIONAL",
    "price": 17734.5
  },
  {
    "category": "Escuadras",
    "code": "16/662",
    "description": "PARTE A PLASTICA 60MM X100 P/PLACA",
    "brand": "NACIONAL",
    "price": 16065.0
  },
  {
    "category": "Felpa",
    "code": "DD-7X4.5",
    "description": "FELPA 7X4.5 COLOR GRIS",
    "brand": "DUODICO",
    "price": 21140.03
  },
  {
    "category": "Felpa",
    "code": "DD-7X5G",
    "description": "FELPA 7X5 COLOR GRIS 250M DUO DICO",
    "brand": "DUODICO",
    "price": 21140.03
  },
  {
    "category": "Felpa",
    "code": "DD-7X5N",
    "description": "FELPA 7X5 COLOR NEGRO 250M DUO DICO",
    "brand": "DUODICO",
    "price": 21140.03
  },
  {
    "category": "Felpa",
    "code": "DD-7X6G",
    "description": "FELPA 7X6 COLOR GRIS 250M DUO DICO",
    "brand": "DUODICO",
    "price": 23253.8
  },
  {
    "category": "Felpa",
    "code": "DD-7X6N",
    "description": "FELPA 7X6 COLOR NEGRO 250M DUO DICO",
    "brand": "DUODICO",
    "price": 23253.8
  },
  {
    "category": "Felpa",
    "code": "DD16",
    "description": "FELPA 5X5X300 METROS",
    "brand": "DUODICO",
    "price": 27531.0
  },
  {
    "category": "Felpa",
    "code": "DD26061",
    "description": "FELPA 7X6X300 METROS",
    "brand": "DUODICO",
    "price": 23541.22
  },
  {
    "category": "Felpa",
    "code": "DD2608",
    "description": "FELPA 7X6X250M CON FIN SEAL GRIS",
    "brand": "DUODICO",
    "price": 33018.93
  },
  {
    "category": "Felpa",
    "code": "DD5X5G",
    "description": "FELPA 5X5 X250 METROS-COLOR NEGRO",
    "brand": "DUODICO",
    "price": 38586.24
  },
  {
    "category": "Felpa",
    "code": "DD7X6G",
    "description": "FELPA 7X6X250M CON FIN SEAL GRIS",
    "brand": "DUODICO",
    "price": 50205.96
  },
  {
    "category": "Felpa",
    "code": "18/148",
    "description": "FELPA 5X4.5 GRIS X300 METROS",
    "brand": "TANIT",
    "price": 35531.38
  },
  {
    "category": "Ferreteria",
    "code": "DD26-5",
    "description": "CUTTER TRINCHETA CALIDAD",
    "brand": "DUODICO",
    "price": 2921.69
  },
  {
    "category": "Ferreteria",
    "code": "DD26-50",
    "description": "ESCALERA PLEGABLE 4X4 NEGRA HIERRO",
    "brand": "DUODICO",
    "price": 202532.4
  },
  {
    "category": "Ferreteria",
    "code": "SK-5",
    "description": "REPUESTO CUTTER TRINCHETA X10",
    "brand": "DUODICO",
    "price": 1199.77
  },
  {
    "category": "Ferreteria",
    "code": "DD26-51",
    "description": "ESCALERA DIELECTRICA FIBRA DE VIDRIO 4X3",
    "brand": "DUODICO",
    "price": 233970.32
  },
  {
    "category": "Ferreteria",
    "code": "DD26-52",
    "description": "ESCALERA DIELECTRICA FIBRA DE VIDRIO 4X4",
    "brand": "DUODICO",
    "price": 284135.04
  },
  {
    "category": "Ferreteria",
    "code": "DD26-55",
    "description": "ESCALERA DIELECTRICA FIBRA DE VIDRIO-20 ESCALONES ROJA",
    "brand": "DUODICO",
    "price": 550890.65
  },
  {
    "category": "Ferreteria",
    "code": "DD26-56",
    "description": "ESCALERA DIELECTRICA FIBRA DE VIDRIO-24 ESCALONES ROJA",
    "brand": "DUODICO",
    "price": 655128.94
  },
  {
    "category": "Ferreteria",
    "code": "DDE6M",
    "description": "ESCALERA EXTENSIBLE FIBRA DE VIDRIO 6 METROS COLOR ROJO",
    "brand": "DUODICO",
    "price": 526901.76
  },
  {
    "category": "Ferreteria",
    "code": "DDE8M",
    "description": "ESCALERA EXTENSIBLE FIBRA DE VIDRIO 8 METROS COLOR ROJO",
    "brand": "DUODICO",
    "price": 703533.61
  },
  {
    "category": "Ferreteria",
    "code": "DD26-1",
    "description": "LINGA DE AMARRE 10 METROS CON CRICKET",
    "brand": "DUODICO",
    "price": 17523.58
  },
  {
    "category": "Ferreteria",
    "code": "DD2945",
    "description": "CORTA VIDRIO TOYO TC-90 CARTUCHO DE PLASTICO",
    "brand": "DUODICO",
    "price": 23284.8
  },
  {
    "category": "Ferreteria",
    "code": "DD37",
    "description": "DESTORNILLADOR DE ACERO S2 PUNTA PH2-ALTA CALIDAD",
    "brand": "DUODICO",
    "price": 2457.0
  },
  {
    "category": "Ferreteria",
    "code": "DD37P",
    "description": "DESTORNILLADOR ALTA CALIDAD ACERO S2 PUNTA PLANA",
    "brand": "DUODICO",
    "price": 2457.0
  },
  {
    "category": "Ferreteria",
    "code": "DD38",
    "description": "DESTORNILLADOR MANGO VERDE PUNTA CON IMAN PH2",
    "brand": "DUODICO",
    "price": 1701.0
  },
  {
    "category": "Ferreteria",
    "code": "DD55",
    "description": "CINTA METRICA PREMIUN 3 METROS CON FRENO",
    "brand": "DUODICO",
    "price": 4455.36
  },
  {
    "category": "Ferreteria",
    "code": "DD56",
    "description": "CINTA METRICA PREMIUN 5 METROS CON FRENO",
    "brand": "DUODICO",
    "price": 5697.72
  },
  {
    "category": "Ferreteria",
    "code": "DD57",
    "description": "CINTA METRICA PREMIUN 7,5 METROS CON FRENO",
    "brand": "DUODICO",
    "price": 8953.56
  },
  {
    "category": "Ferreteria",
    "code": "DD73",
    "description": "PINZA PICO DE PATO-MANDUBULA 3CM",
    "brand": "DUODICO",
    "price": 18671.94
  },
  {
    "category": "Ferreteria",
    "code": "DD991",
    "description": "DISCO DE CORTE Y DESBASTE",
    "brand": "DUODICO",
    "price": 2520.0
  },
  {
    "category": "Ferreteria",
    "code": "DDM1",
    "description": "MARTILLO DE GOMA",
    "brand": "DUODICO",
    "price": 4597.57
  },
  {
    "category": "Ferreteria",
    "code": "DD2301",
    "description": "GUARDACANTO ALUMINIO 10MM X 2,5 MT CUADRADO",
    "brand": "DUODICO",
    "price": 6220.8
  },
  {
    "category": "Ferreteria",
    "code": "DD2304",
    "description": "GUARDACANTO ALUMINIO 10 MM X 2,5 MT CURVO",
    "brand": "DUODICO",
    "price": 2737.15
  },
  {
    "category": "Ferreteria",
    "code": "DD2306",
    "description": "GUARDACANTO ALUMINIO 12MM X 2,5 MT",
    "brand": "DUODICO",
    "price": 5018.12
  },
  {
    "category": "Ferreteria",
    "code": "DD2307",
    "description": "GUARDACANTO ALUMINIO 14MM X 2,5 MT",
    "brand": "DUODICO",
    "price": 8273.66
  },
  {
    "category": "Ferreteria",
    "code": "DD33",
    "description": "TALADRO ELECTRICO 500W-220V",
    "brand": "DUODICO",
    "price": 41076.0
  },
  {
    "category": "Ferreteria",
    "code": "DD34",
    "description": "ATORNILLADOR 2 BATERIA 600W 21V 1500AMP",
    "brand": "DUODICO",
    "price": 97020.0
  },
  {
    "category": "Ferreteria",
    "code": "DD35",
    "description": "AMOLADORA ELECTRICA 125MM 850W",
    "brand": "DUODICO",
    "price": 55944.0
  },
  {
    "category": "Ferreteria",
    "code": "DD41",
    "description": "PUNTAS PARA ATORNILLAR PH2 (X 10 UNIDADES) DOBLES 65MM",
    "brand": "DUODICO",
    "price": 6645.24
  },
  {
    "category": "Ferreteria",
    "code": "DD42",
    "description": "PUNTAS PARA ATORNILLAR PH1 ( X 10 UNIDADES) DOBLES 65MM",
    "brand": "DUODICO",
    "price": 4914.0
  },
  {
    "category": "Ferreteria",
    "code": "DD43",
    "description": "PUNTA PARA ATORNILLAR ANTIDESLIZANTE (ACERO S2) 70MM X10 UNIDADES",
    "brand": "DUODICO",
    "price": 6904.8
  },
  {
    "category": "Ferreteria",
    "code": "DD67",
    "description": "AMOLADORA INALAMBRICA 198V-8500R/MIN",
    "brand": "DUODICO",
    "price": 180457.2
  },
  {
    "category": "Ferreteria",
    "code": "DDCP1",
    "description": "CORTADORA DE PORCELANATO 120 CM",
    "brand": "DUODICO",
    "price": 220653.72
  },
  {
    "category": "Ferreteria",
    "code": "DDCP2",
    "description": "CORTADORA DE PORCELANATO 80 CM",
    "brand": "DUODICO",
    "price": 197303.4
  },
  {
    "category": "Ferreteria",
    "code": "DDCP3",
    "description": "CORTADORA DE PORCELANATO 120 CM",
    "brand": "DUODICO",
    "price": 252318.15
  },
  {
    "category": "Ferreteria",
    "code": "DDCP4",
    "description": "CORTADORA DE PORCELANATO 160 CM",
    "brand": "DUODICO",
    "price": 475879.32
  },
  {
    "category": "Ferreteria",
    "code": "DDCPR1",
    "description": "REPUESTO CORTA PORCELANATO PUNTA DE CARBURO DE TUNGSTENO",
    "brand": "DUODICO",
    "price": 17107.22
  },
  {
    "category": "Ferreteria",
    "code": "DDDC1",
    "description": "DISCO DE CORTE PARA METAL 115 X 1 X 22.2",
    "brand": "DUODICO",
    "price": 495.71
  },
  {
    "category": "Ferreteria",
    "code": "DDI19",
    "description": "CORTADORA DE PORCELANATO 150 CM",
    "brand": "DUODICO",
    "price": 471366.0
  },
  {
    "category": "Ferreteria",
    "code": "DD1",
    "description": "MECHA ACERO M35 ALTA RESISTENCIA 9MM",
    "brand": "DUODICO",
    "price": 5283.26
  },
  {
    "category": "Ferreteria",
    "code": "DD10",
    "description": "MECHA ACERO M35 ALTA RESISTENCIA 10MM",
    "brand": "DUODICO",
    "price": 6397.58
  },
  {
    "category": "Ferreteria",
    "code": "DD2",
    "description": "MECHA ACERO M35 ALTA RESISTENCIA 8MM",
    "brand": "DUODICO",
    "price": 3894.91
  },
  {
    "category": "Ferreteria",
    "code": "DD3",
    "description": "MECHA ACERO M35 ALTA RESISTENCIA 7MM",
    "brand": "DUODICO",
    "price": 2835.0
  },
  {
    "category": "Ferreteria",
    "code": "DD4",
    "description": "MECHA ACERO M35 ALTA RESISTENCIA 6MM",
    "brand": "DUODICO",
    "price": 2147.04
  },
  {
    "category": "Ferreteria",
    "code": "DD424E",
    "description": "MECHA ESCALONADA PARA ALUMINIO 4-20 EXAGONAL",
    "brand": "DUODICO",
    "price": 4932.9
  },
  {
    "category": "Ferreteria",
    "code": "DD425",
    "description": "MECHA ACERO M35 ALTA RESISTENCIA 4.25MM",
    "brand": "DUODICO",
    "price": 1425.06
  },
  {
    "category": "Ferreteria",
    "code": "DD44E",
    "description": "MECHA ESCALONADA ALUMINIO 4-32 EXAGONAL",
    "brand": "DUODICO",
    "price": 10048.5
  },
  {
    "category": "Ferreteria",
    "code": "DD5",
    "description": "MECHA ACERO M35 ALTA RESISTENCIA 5MM",
    "brand": "DUODICO",
    "price": 1927.8
  },
  {
    "category": "Ferreteria",
    "code": "DD6",
    "description": "MECHA ACERO M35 ALTA RESISTENCIA 4MM",
    "brand": "DUODICO",
    "price": 1229.76
  },
  {
    "category": "Ferreteria",
    "code": "DD7",
    "description": "MECHA ACERO M35 ALTA RESISTENCIA 4,5MM",
    "brand": "DUODICO",
    "price": 1331.89
  },
  {
    "category": "Ferreteria",
    "code": "DD8",
    "description": "MECHA ACERO M35 ALTA RESISTENCIA 3MM",
    "brand": "DUODICO",
    "price": 725.76
  },
  {
    "category": "Ferreteria",
    "code": "DD9",
    "description": "MECHA ACERO M35 ALTA RESISTENCIA 3,5MM",
    "brand": "DUODICO",
    "price": 1111.32
  },
  {
    "category": "Ferreteria",
    "code": "DD944",
    "description": "MECHA ESCALONADA PARA ALUMINIO 4MM A 32MM",
    "brand": "DUODICO",
    "price": 9831.78
  },
  {
    "category": "Ferreteria",
    "code": "DD945",
    "description": "MECHA ESCALONADA PARA ACERO 4MM A 32MM",
    "brand": "DUODICO",
    "price": 24154.2
  },
  {
    "category": "Ferreteria",
    "code": "DD46",
    "description": "LENTE DE PROTECCION ECO NEGRO X1",
    "brand": "DUODICO",
    "price": 793.8
  },
  {
    "category": "Ferreteria",
    "code": "DD47",
    "description": "PROTECTOR AUDITIVO DE COPA CALIDAD COLOR AMARILLO",
    "brand": "DUODICO",
    "price": 19152.0
  },
  {
    "category": "Ferreteria",
    "code": "DD48",
    "description": "PROTECTOR AUDITIVO COPA-ECO-COLOR AZUL",
    "brand": "DUODICO",
    "price": 3787.56
  },
  {
    "category": "Ferreteria",
    "code": "DD70-43",
    "description": "ZAPATO DE SEGURIDAD PUNTA DE ACERO TALLE 43 BEIGE",
    "brand": "DUODICO",
    "price": 88280.64
  },
  {
    "category": "Ferreteria",
    "code": "DD1477",
    "description": "REGLA T CORTA VIDRIO SUPERIOR 1,8M",
    "brand": "DUODICO",
    "price": 109249.56
  },
  {
    "category": "Ferreteria",
    "code": "DD1478",
    "description": "REGLA T CORTA VIDRIO SUPERIOR 1,5M",
    "brand": "DUODICO",
    "price": 109249.56
  },
  {
    "category": "Ferreteria",
    "code": "DD1479",
    "description": "REGLA T CORTA VIDRIO SUPERIOR 1,2M",
    "brand": "DUODICO",
    "price": 109249.56
  },
  {
    "category": "Ferreteria",
    "code": "DD1604",
    "description": "SOPAPA VENTOSA SIMPLE 1 BOCA-COLOR NARANJA 50KG",
    "brand": "DUODICO",
    "price": 12952.8
  },
  {
    "category": "Ferreteria",
    "code": "DD1605",
    "description": "SOPAPA VENTOSA DOBLE 2 BOCAS-COLOR NARANJA 90 KG",
    "brand": "DUODICO",
    "price": 16936.92
  },
  {
    "category": "Ferreteria",
    "code": "DD54",
    "description": "SOPAPA VENTOSA TRIPLE SUPER REFORZADA-NEGRA HASTA 230 KG",
    "brand": "DUODICO",
    "price": 63617.4
  },
  {
    "category": "Ferreteria",
    "code": "DD60",
    "description": "SOPAPA VENTOSA TRIPLE 3 BOCAS-COLOR NARANJA 145KG",
    "brand": "DUODICO",
    "price": 23254.31
  },
  {
    "category": "Ferreteria",
    "code": "DDE070",
    "description": "ESCUADRA PLASTICA NEGRA VIDRIERO 70CM",
    "brand": "DUODICO",
    "price": 49896.0
  },
  {
    "category": "Ferreteria",
    "code": "DDE130",
    "description": "ESCUADRA PLASTICA NEGRA VIDRIERO 130CM",
    "brand": "DUODICO",
    "price": 88452.0
  },
  {
    "category": "Ferreteria",
    "code": "DDR1479",
    "description": "REGLA T CON CORTAVIDRIO ECO",
    "brand": "DUODICO",
    "price": 53468.1
  },
  {
    "category": "Insumos",
    "code": "3/WC-601",
    "description": "PORTATOALLAS PAPEL RECTANG AC INOX",
    "brand": "BRONZEN",
    "price": 47048.32
  },
  {
    "category": "Insumos",
    "code": "DD26-81",
    "description": "CINTA EMBALAR TRANSPARENTE 100 METROS",
    "brand": "DUODICO",
    "price": 2184.15
  },
  {
    "category": "Insumos",
    "code": "10/P1",
    "description": "FILM STRETCH 10CM TRANSPARENTE",
    "brand": "NACIONAL",
    "price": 3165.02
  },
  {
    "category": "Insumos",
    "code": "10/P2",
    "description": "FILM STRETCH 50CM CON MANGO-COLOR NEGRO",
    "brand": "NACIONAL",
    "price": 29229.97
  },
  {
    "category": "Insumos",
    "code": "10/P3",
    "description": "FILM STRETCH 10CM NEGRO",
    "brand": "NACIONAL",
    "price": 4664.8
  },
  {
    "category": "Insumos",
    "code": "10/P4",
    "description": "FILM STRETCH 50CM CON MANGO CRISTAL",
    "brand": "NACIONAL",
    "price": 18564.0
  },
  {
    "category": "Insumos",
    "code": "10/P5",
    "description": "ROLLO EMBALADOR BURBUJA 1X100M",
    "brand": "NACIONAL",
    "price": 76540.8
  },
  {
    "category": "Muebles",
    "code": "3/CO10",
    "description": "CAÑO OVAL LISO CROMADO",
    "brand": "BRONZEN",
    "price": 5579.99
  },
  {
    "category": "Muebles",
    "code": "3/F1",
    "description": "SOPORTE LATERAL CAÑO OVAL",
    "brand": "BRONZEN",
    "price": 135.55
  },
  {
    "category": "Muebles",
    "code": "3/F10B",
    "description": "SOPORTE PARA ALACENA L BLANCO CON TAPA",
    "brand": "BRONZEN",
    "price": 506.06
  },
  {
    "category": "Muebles",
    "code": "3/TUH-105",
    "description": "CIERRE LENTO PARA KIT PLACARD",
    "brand": "BRONZEN",
    "price": 9164.26
  },
  {
    "category": "Muebles",
    "code": "3/TUH110",
    "description": "HOJA ADICIONAL ANODIZADO",
    "brand": "BRONZEN",
    "price": 27595.54
  },
  {
    "category": "Muebles",
    "code": "3/TUH110S",
    "description": "HOJA ADICIONAL PLACARD",
    "brand": "BRONZEN",
    "price": 29454.88
  },
  {
    "category": "Muebles",
    "code": "3/TUH110SN",
    "description": "HOJA ADICIONAL PLACARD NEGRO",
    "brand": "BRONZEN",
    "price": 30927.62
  },
  {
    "category": "Muebles",
    "code": "3/TUH120S",
    "description": "KIT PARA PLACARD 2 METROS",
    "brand": "BRONZEN",
    "price": 89705.77
  },
  {
    "category": "Muebles",
    "code": "3/TUH120SN",
    "description": "KIT PARA PLACARD 2 METROS NEGRO",
    "brand": "BRONZEN",
    "price": 94191.06
  },
  {
    "category": "Muebles",
    "code": "3/TUH130S",
    "description": "KIT PARA PLACARD 3 METROS",
    "brand": "BRONZEN",
    "price": 96761.28
  },
  {
    "category": "Muebles",
    "code": "3/TUH130SN",
    "description": "KIT PARA PLACARD 3 METROS NEGRO",
    "brand": "BRONZEN",
    "price": 101599.34
  },
  {
    "category": "Muebles",
    "code": "3/TUH140S",
    "description": "KIT PARA PLACARD 4 METROS",
    "brand": "BRONZEN",
    "price": 114904.02
  },
  {
    "category": "Muebles",
    "code": "3/TUH140SN",
    "description": "KIT PARA PLACARD 4 METROS NEGRO",
    "brand": "BRONZEN",
    "price": 120649.21
  },
  {
    "category": "Muebles",
    "code": "1/C600",
    "description": "CERRADURA PARA MUEBLE/NICHO C/LLAVE PERNO 33X42MM",
    "brand": "CERRATEX",
    "price": 24205.94
  },
  {
    "category": "Muebles",
    "code": "1/C601",
    "description": "CERRADURA SIN FRENTE PARA MUEBLE/NICHO C/LLAVE PERNO 33X42MM",
    "brand": "CERRATEX",
    "price": 24205.94
  },
  {
    "category": "Muebles",
    "code": "1/C602",
    "description": "CERRADURA PARA MUEBLE/NICHO C/LLAVE PERNO 40X44 MM",
    "brand": "CERRATEX",
    "price": 25665.98
  },
  {
    "category": "Panel",
    "code": "P2AV",
    "description": "PANEL POLIESTIRENO- AGUA VIVA 800MMX1760MM",
    "brand": "DUODICO",
    "price": 51728.04
  },
  {
    "category": "Panel",
    "code": "P2D",
    "description": "PANEL POLIESTIRENO- PUNTILLADO 800MMX1760MM",
    "brand": "DUODICO",
    "price": 51728.04
  },
  {
    "category": "Panel",
    "code": "P2G",
    "description": "PANEL POLIESTIRENO- GAVIOTA 800MMX1760MM",
    "brand": "DUODICO",
    "price": 51728.04
  },
  {
    "category": "Panel",
    "code": "PB1-150",
    "description": "PANEL COMPUESTO DE ALUMINIO BLANCO 1-ALUAR 6MM 1500MM X 18500MM",
    "brand": "DUODICO",
    "price": 241019.3
  },
  {
    "category": "Panel",
    "code": "PB1-375",
    "description": "PANEL COMPUESTO DE ALUMINIO BLANCO 1-ALUAR 6MM 1500MM X 3750MM",
    "brand": "DUODICO",
    "price": 467030.16
  },
  {
    "category": "Panel",
    "code": "PB1-75",
    "description": "PANEL COMPUESTO DE ALUMINIO BLANCO 1-ALUAR 6MM 750MM X 1850MM",
    "brand": "DUODICO",
    "price": 126166.29
  },
  {
    "category": "Panel",
    "code": "PB2-150",
    "description": "PANEL COMPUESTO DE ALUMINIO BLANCO-2 BRILLANTE 6MM 1500MM X 18500MM",
    "brand": "DUODICO",
    "price": 241019.3
  },
  {
    "category": "Panel",
    "code": "PB2-375",
    "description": "PANEL COMPUESTO DE ALUMINIO BLANCO-2 BRILLANTE 6MM 1500MM X 3750MM",
    "brand": "DUODICO",
    "price": 467030.16
  },
  {
    "category": "Panel",
    "code": "PB2-75",
    "description": "PANEL COMPUESTO DE ALUMINIO BLANCO-2 BRILLANTE 6MM 750MM X 1850MM",
    "brand": "DUODICO",
    "price": 126166.29
  },
  {
    "category": "Panel",
    "code": "PN-150",
    "description": "PANEL COMPUESTO DE ALUMINIO NEGRO 6MM 1500MM X 18500MM",
    "brand": "DUODICO",
    "price": 252224.59
  },
  {
    "category": "Panel",
    "code": "PN-375",
    "description": "PANEL COMPUESTO DE ALUMINIO NEGRO 6MM 1500MM X 3750MM",
    "brand": "DUODICO",
    "price": 489369.99
  },
  {
    "category": "Panel",
    "code": "PN-75",
    "description": "PANEL COMPUESTO DE ALUMINIO NEGRO 6MM 750MM X 1850MM",
    "brand": "DUODICO",
    "price": 131246.81
  },
  {
    "category": "Pasadores",
    "code": "13/CH4090-2",
    "description": "4090 T-200MM PASADOR A PALANCA (12)",
    "brand": "CHAMICAL",
    "price": 5605.73
  },
  {
    "category": "Pasadores",
    "code": "13/CH4090-6",
    "description": "4090 T-600MM PASADOR A PALANCA (12)",
    "brand": "CHAMICAL",
    "price": 7047.54
  },
  {
    "category": "Pasadores",
    "code": "DD2523B",
    "description": "PASADOR A PALANCA 25X170 COLOR BLANCO CON VARILLA 250MM",
    "brand": "DUODICO",
    "price": 5821.2
  },
  {
    "category": "Pasadores",
    "code": "DD2523N",
    "description": "PASADOR A PALANCA 25X170 COLOR NEGRO CON VARILLA 250MM",
    "brand": "DUODICO",
    "price": 5821.2
  },
  {
    "category": "Pasadores",
    "code": "14/S30102",
    "description": "PASADOR PTA CAJON 22X180 AZUL",
    "brand": "FUMACA",
    "price": 8959.17
  },
  {
    "category": "Pasadores",
    "code": "14/S30112",
    "description": "PASADOR PTA CAJON 22X180 NEGRO",
    "brand": "FUMACA",
    "price": 9274.73
  },
  {
    "category": "Pasadores",
    "code": "14/S30113",
    "description": "PASADOR PTA CAJON 22X180 BLANCO",
    "brand": "FUMACA",
    "price": 9274.73
  },
  {
    "category": "Pasadores",
    "code": "14/S32102",
    "description": "PASADOR PTA CAJON 18X175 AZUL",
    "brand": "FUMACA",
    "price": 5057.11
  },
  {
    "category": "Pasadores",
    "code": "14/S32112",
    "description": "PASADOR PTA CAJON 18X175 NEGRO",
    "brand": "FUMACA",
    "price": 5663.98
  },
  {
    "category": "Pasadores",
    "code": "14/S32113",
    "description": "PASADOR PTA CAJON 18X175 BLANCO",
    "brand": "FUMACA",
    "price": 5663.98
  },
  {
    "category": "Pasadores",
    "code": "21/2207",
    "description": "ALE7/AA207 ESCUADRA HOJA R640 X1 AXAL",
    "brand": "AXAL",
    "price": 1351.38
  },
  {
    "category": "Pasadores",
    "code": "21/3000",
    "description": "H42 METALICO PASADOR PUERTA/PAR AXAL",
    "brand": "AXAL",
    "price": 33278.66
  },
  {
    "category": "Pasadores",
    "code": "13/CH4149",
    "description": "4149 PASADOR LINEA MODENA (20)",
    "brand": "CHAMICAL",
    "price": 2870.5
  },
  {
    "category": "Pasadores",
    "code": "13/CH4149PI",
    "description": "4149 PI PASADOR LINEA MODENA (20)",
    "brand": "CHAMICAL",
    "price": 4235.66
  },
  {
    "category": "Pasadores",
    "code": "6/147",
    "description": "H49 PASADOR PARA PUERTA MODENA",
    "brand": "DØN",
    "price": 2997.33
  },
  {
    "category": "Pasadores",
    "code": "DD2531",
    "description": "H42 PASADOR PUERTA 16 CM",
    "brand": "DUODICO",
    "price": 3024.0
  },
  {
    "category": "Pasadores",
    "code": "DDH42L",
    "description": "PASADOR H42 LARGO",
    "brand": "DUODICO",
    "price": 4158.0
  },
  {
    "category": "Pasadores",
    "code": "6/144A",
    "description": "H43 ZAMAC X 1",
    "brand": "NACIONAL",
    "price": 1769.03
  },
  {
    "category": "Pasadores",
    "code": "5/HCKH42L",
    "description": "H42 LARGO PASADOR 24CM",
    "brand": "SNSHINE",
    "price": 5348.46
  },
  {
    "category": "Pasadores",
    "code": "18/4062",
    "description": "H49 X1 TANIT",
    "brand": "TANIT",
    "price": 3212.78
  },
  {
    "category": "Pasadores",
    "code": "18/4079",
    "description": "H-43 NYLON X1",
    "brand": "TANIT",
    "price": 1218.45
  },
  {
    "category": "Pasadores",
    "code": "18/4197",
    "description": "H-42 TANIT",
    "brand": "TANIT",
    "price": 5993.9
  },
  {
    "category": "Picaportes",
    "code": "3/BRZ-1050",
    "description": "MANIJA RECTA DOBLE BALANCIN ACERO INOX OFERTA",
    "brand": "BRONZEN",
    "price": 14339.16
  },
  {
    "category": "Picaportes",
    "code": "3/BRZ1034",
    "description": "BOCALLAVE UNIVERSAL ANGOSTO HERRERO-ACERO INOX",
    "brand": "BRONZEN",
    "price": 3401.43
  },
  {
    "category": "Picaportes",
    "code": "3/MG-1050",
    "description": "MEDIA MANIJA ACERO INOXIDABLE RECTA GIRATORIA",
    "brand": "BRONZEN",
    "price": 5670.59
  },
  {
    "category": "Picaportes",
    "code": "6/101",
    "description": "H50 TANGO NYON BLANCA",
    "brand": "DØN",
    "price": 3290.62
  },
  {
    "category": "Picaportes",
    "code": "6/102",
    "description": "H50 TANGO NYLON NEGRA",
    "brand": "DØN",
    "price": 3152.84
  },
  {
    "category": "Picaportes",
    "code": "DD11N3",
    "description": "PICAPORTE DE ACERO INOXIDABLE NEGRO HERRERO",
    "brand": "DUODICO",
    "price": 10231.2
  },
  {
    "category": "Picaportes",
    "code": "DD11N3MM",
    "description": "MEDIO PICAPORTE DE ACERO INOXIDABLE NEGRO HERRERO",
    "brand": "DUODICO",
    "price": 5115.6
  },
  {
    "category": "Picaportes",
    "code": "DD26299",
    "description": "PICAPORTE ACERO INOX. REDONDO BOCALLAVE HERRERO",
    "brand": "DUODICO",
    "price": 8956.33
  },
  {
    "category": "Picaportes",
    "code": "17/SB500",
    "description": "PICAPORTE D/BALANCIN PVC ECO SOLO NEGRO",
    "brand": "NACIONAL",
    "price": 2956.81
  },
  {
    "category": "Picaportes",
    "code": "7/101BL",
    "description": "SELFIX M2 CUADRADO BLANCO",
    "brand": "SELFIX",
    "price": 4867.74
  },
  {
    "category": "Picaportes",
    "code": "7/101N",
    "description": "SELFIX M2 CUADRADO NEGRO",
    "brand": "SELFIX",
    "price": 4867.74
  },
  {
    "category": "Picaportes",
    "code": "7/104BL",
    "description": "SELFIX REDONDO BLANCO",
    "brand": "SELFIX",
    "price": 9450.45
  },
  {
    "category": "Picaportes",
    "code": "7/104N",
    "description": "SELFIX REDONDO NEGRO",
    "brand": "SELFIX",
    "price": 9450.45
  },
  {
    "category": "Picaportes",
    "code": "7/110BL",
    "description": "PICAPORTE ISTANA BLANCO SELFIX",
    "brand": "SELFIX",
    "price": 14740.88
  },
  {
    "category": "Picaportes",
    "code": "7/110N",
    "description": "PICAPORTE ISTANA NEGRO SELFIX",
    "brand": "SELFIX",
    "price": 14740.88
  },
  {
    "category": "Picaportes",
    "code": "7/117B",
    "description": "BOCALLAVE SANATORIO HERRERO BLANCO",
    "brand": "SELFIX",
    "price": 3042.38
  },
  {
    "category": "Picaportes",
    "code": "7/117N",
    "description": "BOCALLAVE SANATORIO NEGRO HERRERO",
    "brand": "SELFIX",
    "price": 3042.38
  },
  {
    "category": "Picaportes",
    "code": "7/128BL",
    "description": "PICAPORTE MILENIO BLANCO B/EKONAL SELFIX",
    "brand": "SELFIX",
    "price": 10513.97
  },
  {
    "category": "Picaportes",
    "code": "7/128N",
    "description": "PICAPORTE MILENIO NEGRO B/EKONAL SELFIX",
    "brand": "SELFIX",
    "price": 10513.97
  },
  {
    "category": "Picaportes",
    "code": "3/BRZ-1032",
    "description": "BOCALLAVE ANGOSTO MODENA INOXIDABLE PAR",
    "brand": "BRONZEN",
    "price": 3442.87
  },
  {
    "category": "Picaportes",
    "code": "3/FA430B",
    "description": "H50 MANIJA DOBLE BALANCIN-BLANCO",
    "brand": "BRONZEN",
    "price": 10265.21
  },
  {
    "category": "Picaportes",
    "code": "3/FA430N",
    "description": "H50 MANIJA DOBLE BALANCIN-NEGRO",
    "brand": "BRONZEN",
    "price": 10265.21
  },
  {
    "category": "Picaportes",
    "code": "DD11N1",
    "description": "PICAPORTE DE ACERO INOXIDABLE NEGRO MODENA",
    "brand": "DUODICO",
    "price": 10231.2
  },
  {
    "category": "Picaportes",
    "code": "DD2528B",
    "description": "H50 TIPO MANON COLOR BLANCO",
    "brand": "DUODICO",
    "price": 9695.7
  },
  {
    "category": "Picaportes",
    "code": "DD2528N",
    "description": "H50 TIPO MANON COLOR NEGRO",
    "brand": "DUODICO",
    "price": 9695.7
  },
  {
    "category": "Picaportes",
    "code": "DD27B",
    "description": "H50 NEO COLOR BLANCO BOCALLAVE PLASTICO",
    "brand": "DUODICO",
    "price": 7938.0
  },
  {
    "category": "Picaportes",
    "code": "DD27N",
    "description": "H50 NEO COLOR NEGRO BOCALLAVE PLASTICO",
    "brand": "DUODICO",
    "price": 7938.0
  },
  {
    "category": "Picaportes",
    "code": "DDH50N",
    "description": "H50 ALUMINIO PUENTE NEGRO",
    "brand": "DUODICO",
    "price": 12783.96
  },
  {
    "category": "Picaportes",
    "code": "18/4173",
    "description": "H-63 LARGO BLANCO TANIT",
    "brand": "TANIT",
    "price": 16150.62
  },
  {
    "category": "Picaportes",
    "code": "18/4655",
    "description": "H-50 PRIMERA BCO X1 TANIT",
    "brand": "TANIT",
    "price": 15646.54
  },
  {
    "category": "Picaportes",
    "code": "D-03",
    "description": "MIRILLA ACERO PARA PUERTA 25-42MM (12)",
    "brand": "DUODICO",
    "price": 1905.6
  },
  {
    "category": "Picaportes",
    "code": "DD11B",
    "description": "PICAPORTE ACERO INOXDABLE BOCALLAVE P/LINEA HERRERO",
    "brand": "DUODICO",
    "price": 9776.21
  },
  {
    "category": "Picaportes",
    "code": "DD11BM",
    "description": "MEDIO PICAPORTE ACERO INOXDABLE BOCALLAVE P/LINEA HERRERO",
    "brand": "DUODICO",
    "price": 4888.11
  },
  {
    "category": "Picaportes",
    "code": "DD11M",
    "description": "PICAPORTE ACERO INOXDABLE BOCALLAVE P/LINEA MODENA",
    "brand": "DUODICO",
    "price": 9776.21
  },
  {
    "category": "Picaportes",
    "code": "DD2519B",
    "description": "H50 ALUMINIO TIPO TANIT BOCALLAVE PLASTICO COLOR BLANCO",
    "brand": "DUODICO",
    "price": 12299.62
  },
  {
    "category": "Picaportes",
    "code": "DD2519N",
    "description": "H50 ALUMINIO TIPO TANIT BOCALLAVE PLASTICO COLOR NEGRO",
    "brand": "DUODICO",
    "price": 12299.62
  },
  {
    "category": "Picaportes",
    "code": "DD2803",
    "description": "PICAPORTE ACERO INOX CURVO - BOCALLAVE OVAL MODENA",
    "brand": "DUODICO",
    "price": 9389.52
  },
  {
    "category": "Picaportes",
    "code": "DD2804",
    "description": "PICAPORTE ACERO INOX CURVO - BOCALLAVE OVAL HERRERO",
    "brand": "DUODICO",
    "price": 9389.52
  },
  {
    "category": "Picaportes",
    "code": "DD2808",
    "description": "BOCALLAVES REDONDOS ACERO INOX-AGUJERO HORIZONTAL XPAR",
    "brand": "DUODICO",
    "price": 1816.42
  },
  {
    "category": "Picaportes",
    "code": "DD28B",
    "description": "PICAPORTE ALUMINIO PEQUEÑO BLANCO SIN BOCALLAVE",
    "brand": "DUODICO",
    "price": 5040.0
  },
  {
    "category": "Picaportes",
    "code": "DD28N",
    "description": "PICAPORTE ALUMINIO PEQUEÑO NEGRO SIN BOCALLAVE",
    "brand": "DUODICO",
    "price": 5040.0
  },
  {
    "category": "Picaportes",
    "code": "DDH50B",
    "description": "H50 ALUMINIO PUENTE BLANCO",
    "brand": "DUODICO",
    "price": 12783.96
  },
  {
    "category": "Picaportes",
    "code": "22/700201",
    "description": "MINISTERIO D/B ALUMINIO CEPILLADO",
    "brand": "NACIONAL",
    "price": 5701.05
  },
  {
    "category": "Picaportes",
    "code": "22/700207",
    "description": "MINISTERIO D/B ALUMINIO BLANCA",
    "brand": "NACIONAL",
    "price": 6569.5
  },
  {
    "category": "Picaportes",
    "code": "22/700209",
    "description": "MINISTERIO D/B ALUMINIO NEGRO",
    "brand": "NACIONAL",
    "price": 6569.5
  },
  {
    "category": "Picaportes",
    "code": "3/BRZ1040U",
    "description": "MANIJA RECTA DOBLE BALANCIN P/PUERTA PLACA ACERO INOX",
    "brand": "BRONZEN",
    "price": 13395.69
  },
  {
    "category": "Picaportes",
    "code": "DD11",
    "description": "PICAPORTE ACERO INOXDABLE BOCALLAVE P/PUERTA PLACA",
    "brand": "DUODICO",
    "price": 9776.21
  },
  {
    "category": "Picaportes",
    "code": "DD11N2",
    "description": "PICAPORTE DE ACERO INOXIDABLE NEGRO PLACA",
    "brand": "DUODICO",
    "price": 10231.2
  },
  {
    "category": "Plasticos",
    "code": "13/CH2116B",
    "description": "5116 TAPA CONDENSACION BLANCO (20 PARES)",
    "brand": "CHAMICAL",
    "price": 655.0
  },
  {
    "category": "Plasticos",
    "code": "13/CH5116N",
    "description": "5116 TAPA CONDENSACION NEGRO (20 PARES)",
    "brand": "CHAMICAL",
    "price": 655.0
  },
  {
    "category": "Plasticos",
    "code": "13/CH5117B",
    "description": "5117 TOPE PARANTE LATERAL BLANCO (80)",
    "brand": "CHAMICAL",
    "price": 425.14
  },
  {
    "category": "Plasticos",
    "code": "13/CH5117N",
    "description": "5117 TOPE PARANTE LATERAL NEGRO (80)",
    "brand": "CHAMICAL",
    "price": 425.14
  },
  {
    "category": "Plasticos",
    "code": "13/CH5118B",
    "description": "5118 TOPE PARANTE CENTRAL BLANCO (80)",
    "brand": "CHAMICAL",
    "price": 552.44
  },
  {
    "category": "Plasticos",
    "code": "13/CH5118N",
    "description": "5118 TOPE PARANTE CENTRAL NEGRO (80)",
    "brand": "CHAMICAL",
    "price": 552.44
  },
  {
    "category": "Plasticos",
    "code": "6/11",
    "description": "T112 JUNTA DE ESTANQUEIDAD A30 X100",
    "brand": "DØN",
    "price": 20986.6
  },
  {
    "category": "Plasticos",
    "code": "6/112",
    "description": "T112 CAJA DE AGUA A/30 X 100",
    "brand": "DØN",
    "price": 25693.93
  },
  {
    "category": "Plasticos",
    "code": "6/113",
    "description": "T113X20 PARES JUNTA ESTANQUIEDAD TRES GUIA",
    "brand": "DØN",
    "price": 22273.96
  },
  {
    "category": "Plasticos",
    "code": "6/12",
    "description": "T115 CLIP TAPA PREMARCO A30 X100",
    "brand": "DØN",
    "price": 8003.06
  },
  {
    "category": "Plasticos",
    "code": "6/13",
    "description": "T116 TAPON LATERAL A30 NEGRO X50 PARES",
    "brand": "DØN",
    "price": 12006.71
  },
  {
    "category": "Plasticos",
    "code": "6/14",
    "description": "T117 TOPE LATERAL A30 NEGRO X50",
    "brand": "DØN",
    "price": 7337.37
  },
  {
    "category": "Plasticos",
    "code": "6/15",
    "description": "T118 TOPE CENTRAL A30 NEGRO X50",
    "brand": "DØN",
    "price": 7337.37
  },
  {
    "category": "Plasticos",
    "code": "6/239",
    "description": "T132 TAPON ANTI POLVO A30 PLASTICO ECONOMICO X 8",
    "brand": "DØN",
    "price": 12049.8
  },
  {
    "category": "Plasticos",
    "code": "6/25",
    "description": "T116 TAPON LATERAL A30 BLANCO X50 PARES",
    "brand": "DØN",
    "price": 13340.19
  },
  {
    "category": "Plasticos",
    "code": "6/26",
    "description": "T117 TOPE LATERAL A30 BLANCO X 50",
    "brand": "DØN",
    "price": 8003.06
  },
  {
    "category": "Plasticos",
    "code": "6/27",
    "description": "T118 TOPE CENTRAL A30 BLANCO X50",
    "brand": "DØN",
    "price": 8003.06
  },
  {
    "category": "Plasticos",
    "code": "18/7521",
    "description": "T115 X100 TANIT",
    "brand": "TANIT",
    "price": 10160.22
  },
  {
    "category": "Plasticos",
    "code": "18/7522",
    "description": "T116 NEGRO X50 PARES TANIT",
    "brand": "TANIT",
    "price": 14749.28
  },
  {
    "category": "Plasticos",
    "code": "18/7523",
    "description": "T117 NEGRO X50 TANIT",
    "brand": "TANIT",
    "price": 15000.52
  },
  {
    "category": "Plasticos",
    "code": "18/7524",
    "description": "T118 NEGRO X50 TANIT",
    "brand": "TANIT",
    "price": 16095.16
  },
  {
    "category": "Plasticos",
    "code": "18/7545",
    "description": "T116 BLANCO X50 PARES TANIT",
    "brand": "TANIT",
    "price": 15594.33
  },
  {
    "category": "Plasticos",
    "code": "18/7546",
    "description": "T117 BLANCO X50 TANIT",
    "brand": "TANIT",
    "price": 15498.07
  },
  {
    "category": "Plasticos",
    "code": "18/7547",
    "description": "T118 BLANCO X50 TANIT",
    "brand": "TANIT",
    "price": 17541.38
  },
  {
    "category": "Plasticos",
    "code": "18/7548",
    "description": "T-132 TANIT",
    "brand": "TANIT",
    "price": 22232.48
  },
  {
    "category": "Plasticos",
    "code": "16/02",
    "description": "R43 PATIN MOSQUERA ECO X100 SOLO SUPERIOR",
    "brand": "NACIONAL",
    "price": 4998.0
  },
  {
    "category": "Plasticos",
    "code": "7/20002",
    "description": "ADR PATIN MOSQUITERO INFERIOR X 100",
    "brand": "NACIONAL",
    "price": 2272.66
  },
  {
    "category": "Plasticos",
    "code": "7/20026",
    "description": "PARTE P PATIN MOSQ. SUPERIOR X100",
    "brand": "NACIONAL",
    "price": 2272.66
  },
  {
    "category": "Plasticos",
    "code": "7/20027",
    "description": "PARTE PB PATIN MOSQ. REGULABLE X100",
    "brand": "NACIONAL",
    "price": 1790.61
  },
  {
    "category": "Plasticos",
    "code": "21/1062",
    "description": "AGU HEBILLA TERMINAL /20 AXAL",
    "brand": "AXAL",
    "price": 24859.31
  },
  {
    "category": "Plasticos",
    "code": "21/1067",
    "description": "AGQ ESLABON CORTINA/100 AXAL",
    "brand": "AXAL",
    "price": 16098.64
  },
  {
    "category": "Plasticos",
    "code": "21/1068",
    "description": "AGO DERECHO TAPON BARRIO/100 AXAL",
    "brand": "AXAL",
    "price": 17709.23
  },
  {
    "category": "Plasticos",
    "code": "21/1069",
    "description": "AGO IZQUIERDO TAPON BARRIO /100 AXAL",
    "brand": "AXAL",
    "price": 17709.23
  },
  {
    "category": "Plasticos",
    "code": "21/6558",
    "description": "AGS 58MM FLEJE CORTINA BARRIO/25 AXAL",
    "brand": "AXAL",
    "price": 307756.15
  },
  {
    "category": "Plasticos",
    "code": "21/6560",
    "description": "AGS 59.6MM FLEJE CORTINA BARRIO 25M AXAL",
    "brand": "AXAL",
    "price": 307756.15
  },
  {
    "category": "Plasticos",
    "code": "18/47",
    "description": "AGO DERECHO TANIT",
    "brand": "TANIT",
    "price": 16483.45
  },
  {
    "category": "Plasticos",
    "code": "18/61",
    "description": "AGO IZQUIERDO TANIT",
    "brand": "TANIT",
    "price": 16483.45
  },
  {
    "category": "Plasticos",
    "code": "18/63",
    "description": "AGQ X100 TANIT",
    "brand": "TANIT",
    "price": 11507.73
  },
  {
    "category": "Plasticos",
    "code": "21/0101190001",
    "description": "H119/AA183 TRABA GUILL BLANCO /PAR",
    "brand": "AXAL",
    "price": 2355.88
  },
  {
    "category": "Plasticos",
    "code": "21/010119000",
    "description": "H119/AA183 TRABA GUILL NEGRO /PAR",
    "brand": "AXAL",
    "price": 2355.88
  },
  {
    "category": "Plasticos",
    "code": "21/0701",
    "description": "R3 PATIN MAMPARA INT NEGRO /100 AXAL",
    "brand": "AXAL",
    "price": 14635.22
  },
  {
    "category": "Plasticos",
    "code": "21/3950",
    "description": "PRE950/AA319 PRESILLA HOJA P/V/100 AXAL",
    "brand": "AXAL",
    "price": 105476.35
  },
  {
    "category": "Plasticos",
    "code": "21/3951",
    "description": "PRE951/AA318 PRESILLA COLU P/V/100 AXAL",
    "brand": "AXAL",
    "price": 140640.0
  },
  {
    "category": "Plasticos",
    "code": "21/502071",
    "description": "R2 PATIN HOJA EXT. MAMPARA/100 AXAL",
    "brand": "AXAL",
    "price": 7840.87
  },
  {
    "category": "Plasticos",
    "code": "21/5152",
    "description": "AEH GUIA INFERIOR MAMPARA NEGRA/75 AXAL",
    "brand": "AXAL",
    "price": 19513.98
  },
  {
    "category": "Plasticos",
    "code": "13/CH5000",
    "description": "5000 DISTANCIADOR REGISTRABLE (30)",
    "brand": "CHAMICAL",
    "price": 734.2
  },
  {
    "category": "Plasticos",
    "code": "13/CH5088",
    "description": "5088 DISTANCIADOR REGISTRABLE (100UN)",
    "brand": "CHAMICAL",
    "price": 305.7
  },
  {
    "category": "Plasticos",
    "code": "6/298",
    "description": "R43 PATIN PARA MOSQUERA INFERIOR - SUPERIOR X100 C/TORNILLO",
    "brand": "DØN",
    "price": 19387.33
  },
  {
    "category": "Plasticos",
    "code": "6/45",
    "description": "TIRADOR PLASTICO BLANCO X20",
    "brand": "DØN",
    "price": 3872.19
  },
  {
    "category": "Plasticos",
    "code": "6/46",
    "description": "TIRADOR PLASTICO NEGRO X20",
    "brand": "DØN",
    "price": 3872.19
  },
  {
    "category": "Plasticos",
    "code": "16/346",
    "description": "ANTIRRUIDO UNIVERSAL X5000",
    "brand": "NACIONAL",
    "price": 108290.0
  },
  {
    "category": "Plasticos",
    "code": "16/346U",
    "description": "ANTIRRUIDO UNIVERSAL X 100",
    "brand": "NACIONAL",
    "price": 2320.5
  },
  {
    "category": "Plasticos",
    "code": "16/349",
    "description": "PATIN MOSQUITERO ADR X100",
    "brand": "NACIONAL",
    "price": 2142.0
  },
  {
    "category": "Plasticos",
    "code": "16/350",
    "description": "PATIN MOSQUITERO P X100",
    "brand": "NACIONAL",
    "price": 2142.0
  },
  {
    "category": "Plasticos",
    "code": "16/351",
    "description": "PATIN MOSQUIETERO PB X100",
    "brand": "NACIONAL",
    "price": 2142.0
  },
  {
    "category": "Plasticos",
    "code": "22/TB",
    "description": "TIRADOR T BLANCO X100",
    "brand": "NACIONAL",
    "price": 16807.69
  },
  {
    "category": "Plasticos",
    "code": "22/TN",
    "description": "TIRADOR T NEGRO X100",
    "brand": "NACIONAL",
    "price": 12481.5
  },
  {
    "category": "Plasticos",
    "code": "7/20040",
    "description": "TRABA HOJA X PAR",
    "brand": "NACIONAL",
    "price": 502.61
  },
  {
    "category": "Plasticos",
    "code": "7/P20024",
    "description": "PARTE J 5MM X1000",
    "brand": "NACIONAL",
    "price": 11871.96
  },
  {
    "category": "Plasticos",
    "code": "21/1127",
    "description": "T127 TOPE HOJA PAR. LAT. C/SUP/50 AXAL",
    "brand": "AXAL",
    "price": 29271.48
  },
  {
    "category": "Plasticos",
    "code": "21/1129",
    "description": "T129 TAPON HERMET CAJA AG M45 /50 PARES AXAL",
    "brand": "AXAL",
    "price": 7439.22
  },
  {
    "category": "Plasticos",
    "code": "21/2114",
    "description": "AA211/T155 TOPE PTE R640 NEGRO/100",
    "brand": "AXAL",
    "price": 31709.82
  },
  {
    "category": "Plasticos",
    "code": "12/C40",
    "description": "T127 X 100 ECO",
    "brand": "NACIONAL",
    "price": 13528.68
  },
  {
    "category": "Plasticos",
    "code": "18/5",
    "description": "T-127 NEW / AA-210 X50 J TANIT",
    "brand": "TANIT",
    "price": 45004.16
  },
  {
    "category": "Plasticos",
    "code": "21/0160",
    "description": "AGN TAPON PERFIL N° 53/50 AXAL",
    "brand": "AXAL",
    "price": 13415.01
  },
  {
    "category": "Plasticos",
    "code": "21/0168",
    "description": "AGV TAPON PERFIL N° 54 /25 PARES AXAL",
    "brand": "AXAL",
    "price": 13415.01
  },
  {
    "category": "Plasticos",
    "code": "21/1001",
    "description": "T100 TAPA PUERTA MODENA BLANCO AXAL",
    "brand": "AXAL",
    "price": 7805.6
  },
  {
    "category": "Plasticos",
    "code": "21/1002",
    "description": "T100 TAPA PUERTA MODENA NEGRO AXAL",
    "brand": "AXAL",
    "price": 7805.6
  },
  {
    "category": "Plasticos",
    "code": "21/1701",
    "description": "ADZ BOTON TAPA TORNILLO BLANCO /100 AXAL",
    "brand": "AXAL",
    "price": 5123.02
  },
  {
    "category": "Plasticos",
    "code": "21/1702",
    "description": "ADZ BOTON TAPA TORNILLO NEGRO/100 AXAL",
    "brand": "AXAL",
    "price": 5123.02
  },
  {
    "category": "Plasticos",
    "code": "13/CH5010B",
    "description": "5010 TAPA AGUJERO BLANCO (200UN)",
    "brand": "CHAMICAL",
    "price": 64.86
  },
  {
    "category": "Plasticos",
    "code": "13/CH5010N",
    "description": "5010 TAPA AGUJERO NEGRO (200UN)",
    "brand": "CHAMICAL",
    "price": 64.86
  },
  {
    "category": "Plasticos",
    "code": "13/CH5043",
    "description": "5043 PATIN P/ MOSQUITERO (100)",
    "brand": "CHAMICAL",
    "price": 336.04
  },
  {
    "category": "Plasticos",
    "code": "13/CH5069B",
    "description": "5069 CUBRE DESAGUE BLANCO (100UN)",
    "brand": "CHAMICAL",
    "price": 150.81
  },
  {
    "category": "Plasticos",
    "code": "13/CH5069N",
    "description": "5069 CUBRE DESAGUE NEGRO (100UN)",
    "brand": "CHAMICAL",
    "price": 150.81
  },
  {
    "category": "Plasticos",
    "code": "13/CH5087",
    "description": "5087 CLIP P/TAPA PREMARCO (100UN)",
    "brand": "CHAMICAL",
    "price": 204.81
  },
  {
    "category": "Plasticos",
    "code": "13/CH5089B",
    "description": "5089 TOPE PARANTE LATE. BLANCO (100UN)",
    "brand": "CHAMICAL",
    "price": 225.55
  },
  {
    "category": "Plasticos",
    "code": "13/CH5089N",
    "description": "5089 TOPE PARANTE LATE. NEGRO (100UN)",
    "brand": "CHAMICAL",
    "price": 225.55
  },
  {
    "category": "Plasticos",
    "code": "13/CH5090B",
    "description": "5090 TOPE PARANTE CENT. BLANCO (100UN)",
    "brand": "CHAMICAL",
    "price": 456.34
  },
  {
    "category": "Plasticos",
    "code": "13/CH5090N",
    "description": "5090 TOPE PARANTE CENT. NEGRO (100UN)",
    "brand": "CHAMICAL",
    "price": 456.34
  },
  {
    "category": "Plasticos",
    "code": "13/CH5091B",
    "description": "5091 TAPA CONDENSACION BLANCO (50UN)",
    "brand": "CHAMICAL",
    "price": 541.91
  },
  {
    "category": "Plasticos",
    "code": "13/CH5091N",
    "description": "5091 TAPA CONDENSACION NEGRO (50UN)",
    "brand": "CHAMICAL",
    "price": 541.91
  },
  {
    "category": "Plasticos",
    "code": "13/CH5094B",
    "description": "5094 CUBRE DRENAJE BLANCO (100UN)",
    "brand": "CHAMICAL",
    "price": 137.03
  },
  {
    "category": "Plasticos",
    "code": "13/CH5094N",
    "description": "5094 CUBRE DRENAJE NEGRO (100UN)",
    "brand": "CHAMICAL",
    "price": 137.03
  },
  {
    "category": "Plasticos",
    "code": "13/CH5095B",
    "description": "5095 TAPA TORNILLO BLANCO (200UN)",
    "brand": "CHAMICAL",
    "price": 65.02
  },
  {
    "category": "Plasticos",
    "code": "13/CH5095N",
    "description": "5095 TAPA TORNILLO NEGRO (200UN)",
    "brand": "CHAMICAL",
    "price": 65.02
  },
  {
    "category": "Plasticos",
    "code": "13/CH5096",
    "description": "5096 CLIP P/CONTRAVIDRIO (200UN)",
    "brand": "CHAMICAL",
    "price": 128.13
  },
  {
    "category": "Plasticos",
    "code": "13/CH5100CN",
    "description": "5100C CUBRE DESAGUE NEGRO (100UN)",
    "brand": "CHAMICAL",
    "price": 137.03
  },
  {
    "category": "Plasticos",
    "code": "13/CH5100RN",
    "description": "5100R CUBRE DESAGUE NEGRO (100UN)",
    "brand": "CHAMICAL",
    "price": 137.03
  },
  {
    "category": "Plasticos",
    "code": "13/CH5105",
    "description": "5105 PATIN P/MOSQUITERO (100UN)",
    "brand": "CHAMICAL",
    "price": 335.92
  },
  {
    "category": "Plasticos",
    "code": "13/CH5153B",
    "description": "5153 CUBRE PARANTE LAT. BLANCO (100)",
    "brand": "CHAMICAL",
    "price": 137.03
  },
  {
    "category": "Plasticos",
    "code": "13/CH5153N",
    "description": "5153 CUBRE PARANTE LAT. NEGRO (100UN)",
    "brand": "CHAMICAL",
    "price": 137.03
  },
  {
    "category": "Plasticos",
    "code": "6/1",
    "description": "T88 TACO REGULADOR PLASTICO X100",
    "brand": "DØN",
    "price": 10724.73
  },
  {
    "category": "Plasticos",
    "code": "6/10",
    "description": "T93 NEGRO ALUMINIO X20",
    "brand": "DØN",
    "price": 20259.96
  },
  {
    "category": "Plasticos",
    "code": "6/17",
    "description": "T130/T94 BOCA DESAGUE NEGRO X100",
    "brand": "DØN",
    "price": 3600.84
  },
  {
    "category": "Plasticos",
    "code": "6/18",
    "description": "T131/T69 TAPA DESAGUE NEGRO X100 (T69)",
    "brand": "DØN",
    "price": 3734.21
  },
  {
    "category": "Plasticos",
    "code": "6/19",
    "description": "T89 TOPE PARANTE LATERAL COLOR BLANCO X100",
    "brand": "DØN",
    "price": 4001.54
  },
  {
    "category": "Plasticos",
    "code": "6/195",
    "description": "T91 TAPON CONDENSACION VENTANA BLANCO X50 PARES",
    "brand": "DØN",
    "price": 8003.06
  },
  {
    "category": "Plasticos",
    "code": "6/2",
    "description": "T96 CLIP CONTRAVIDRIO X100 PRO",
    "brand": "DØN",
    "price": 5335.02
  },
  {
    "category": "Plasticos",
    "code": "6/20",
    "description": "T90 TOPE PARANTE CENTRAL COLOR BLANCO X100",
    "brand": "DØN",
    "price": 9338.66
  },
  {
    "category": "Plasticos",
    "code": "6/203",
    "description": "T92 CAJA AGUA X100",
    "brand": "DØN",
    "price": 19893.02
  },
  {
    "category": "Plasticos",
    "code": "6/22",
    "description": "T93 BLANCO DE ALUMINIO X20",
    "brand": "DØN",
    "price": 21875.59
  },
  {
    "category": "Plasticos",
    "code": "6/23",
    "description": "T95 TAPA TORNILLO BLANCO X200",
    "brand": "DØN",
    "price": 5067.59
  },
  {
    "category": "Plasticos",
    "code": "6/237",
    "description": "T93 TAPON ANTI POLVO PLASTICO X20",
    "brand": "DØN",
    "price": 15055.43
  },
  {
    "category": "Plasticos",
    "code": "6/28",
    "description": "T130/T94 BOCA DESAGUE BLANCO X100",
    "brand": "DØN",
    "price": 4001.54
  },
  {
    "category": "Plasticos",
    "code": "6/29",
    "description": "T131/T69 TAPA DESAGUE BLANCO X100",
    "brand": "DØN",
    "price": 4268.64
  },
  {
    "category": "Plasticos",
    "code": "6/342",
    "description": "T98 X 10 PARES",
    "brand": "DØN",
    "price": 18776.74
  },
  {
    "category": "Plasticos",
    "code": "6/7",
    "description": "T95 TAPA TORNILLO NEGRO X200",
    "brand": "DØN",
    "price": 4709.28
  },
  {
    "category": "Plasticos",
    "code": "6/9",
    "description": "T92 JUNTA ESTANQUEIDAD X100",
    "brand": "DØN",
    "price": 14433.1
  },
  {
    "category": "Plasticos",
    "code": "22/E-73",
    "description": "E73 ESC MOSQ MODENA PLASTICA",
    "brand": "NACIONAL",
    "price": 16931.29
  },
  {
    "category": "Plasticos",
    "code": "22/R-43S",
    "description": "R43 PATIN SUPERIOR MODENA",
    "brand": "NACIONAL",
    "price": 14814.88
  },
  {
    "category": "Plasticos",
    "code": "22/T98",
    "description": "T98 TAPON DOBLE CONTACTO X10 PARES",
    "brand": "NACIONAL",
    "price": 15329.69
  },
  {
    "category": "Plasticos",
    "code": "4/1A",
    "description": "T87 CLIP TAPA PREMARCO NEGRO X100",
    "brand": "NACIONAL",
    "price": 4038.89
  },
  {
    "category": "Plasticos",
    "code": "4/2A",
    "description": "T89 TOPE PARANTE LATERAL NEGRO X100",
    "brand": "NACIONAL",
    "price": 3007.96
  },
  {
    "category": "Plasticos",
    "code": "4/3A",
    "description": "T90 TOPE PARANTE CENTRAL NEGRO C/ARANDELA X100",
    "brand": "NACIONAL",
    "price": 6200.14
  },
  {
    "category": "Plasticos",
    "code": "4/4A",
    "description": "T91 TOPE LATERAL DE CONDENSACION NEGRO X50 PARES",
    "brand": "NACIONAL",
    "price": 4586.02
  },
  {
    "category": "Plasticos",
    "code": "4/9A",
    "description": "T102 T103 TACO CORTINA DE ENRROLLAR NEGRO X50 PARES",
    "brand": "NACIONAL",
    "price": 12280.94
  },
  {
    "category": "Plasticos",
    "code": "6/1271",
    "description": "T101 JUNTA X50 TRES GUIAS MODENA",
    "brand": "NACIONAL",
    "price": 19080.33
  },
  {
    "category": "Plasticos",
    "code": "18/3",
    "description": "T-088 ZAMAC / AA-2+69 X100 TANIT",
    "brand": "TANIT",
    "price": 76794.65
  },
  {
    "category": "Plasticos",
    "code": "18/4",
    "description": "T-088 NYLON / AA-269 X100 NEGRO TANIT",
    "brand": "TANIT",
    "price": 28532.78
  },
  {
    "category": "Plasticos",
    "code": "18/5000",
    "description": "T87 X100 TANIT",
    "brand": "TANIT",
    "price": 10767.09
  },
  {
    "category": "Plasticos",
    "code": "18/5002",
    "description": "T89 NEGRO X100 TANIT",
    "brand": "TANIT",
    "price": 10767.09
  },
  {
    "category": "Plasticos",
    "code": "18/5003",
    "description": "T90 NEGRO X100 TANIT",
    "brand": "TANIT",
    "price": 24871.98
  },
  {
    "category": "Plasticos",
    "code": "18/5004",
    "description": "T91 NEGRO X50 PARES TANIT",
    "brand": "TANIT",
    "price": 14176.68
  },
  {
    "category": "Plasticos",
    "code": "18/5006",
    "description": "T95 BLANCO X200 TANIT",
    "brand": "TANIT",
    "price": 6758.79
  },
  {
    "category": "Plasticos",
    "code": "18/5007",
    "description": "T96 X100 TANIT",
    "brand": "TANIT",
    "price": 8075.48
  },
  {
    "category": "Plasticos",
    "code": "18/5011",
    "description": "T131 BLANCO X50 TANIT",
    "brand": "TANIT",
    "price": 6280.01
  },
  {
    "category": "Plasticos",
    "code": "18/5013",
    "description": "T95 NEGRO X200 TANIT",
    "brand": "TANIT",
    "price": 6612.42
  },
  {
    "category": "Plasticos",
    "code": "18/5055",
    "description": "T91 BLANCO X50 PARES TANIT",
    "brand": "TANIT",
    "price": 14176.68
  },
  {
    "category": "Plasticos",
    "code": "18/5056",
    "description": "T-100 X100 (U.) TAPA TORNILLO",
    "brand": "TANIT",
    "price": 5204.11
  },
  {
    "category": "Plasticos",
    "code": "18/5061",
    "description": "T90 BLANCO X100 TANIT",
    "brand": "TANIT",
    "price": 27456.07
  },
  {
    "category": "Plasticos",
    "code": "18/5098",
    "description": "T131 NEGRO X50 TANIT",
    "brand": "TANIT",
    "price": 6280.01
  },
  {
    "category": "Plasticos",
    "code": "7/20005",
    "description": "B26 BLANCO X 200 UNIDADES",
    "brand": "NACIONAL",
    "price": 6329.26
  },
  {
    "category": "Plasticos",
    "code": "13/CH5115",
    "description": "5115 CLIP P/ TAPA PREMARCO A30",
    "brand": "CHAMICAL",
    "price": 229.25
  },
  {
    "category": "Plasticos",
    "code": "7/20001",
    "description": "TAPON ABD X UNIDAD",
    "brand": "NACIONAL",
    "price": 486.71
  },
  {
    "category": "Plasticos",
    "code": "7/20004",
    "description": "ANTIRRUIDO Nº 2 X 100 UNID.",
    "brand": "NACIONAL",
    "price": 2322.95
  },
  {
    "category": "Plasticos",
    "code": "7/20024",
    "description": "PARTE J 5 MM. X 200 UNID.",
    "brand": "NACIONAL",
    "price": 2374.39
  },
  {
    "category": "Plasticos",
    "code": "7/20025",
    "description": "PARTE J 7 MM. X 200 UNIDADES",
    "brand": "NACIONAL",
    "price": 2741.51
  },
  {
    "category": "Plasticos",
    "code": "7/20036",
    "description": "RR - PORTA TOALLA BLANCO X40",
    "brand": "NACIONAL",
    "price": 10731.81
  },
  {
    "category": "Plasticos",
    "code": "7/20037",
    "description": "RR - PORTA TOALLA NEGRO X40",
    "brand": "NACIONAL",
    "price": 10731.81
  },
  {
    "category": "Plasticos",
    "code": "16/01",
    "description": "PLETINA PLASTICA X 30M",
    "brand": "NACIONAL",
    "price": 32860.94
  },
  {
    "category": "Plasticos",
    "code": "16/013",
    "description": "PLETINA X3 METROS",
    "brand": "NACIONAL",
    "price": 3852.66
  },
  {
    "category": "Plasticos",
    "code": "7/20006",
    "description": "B26 NEGRO X 200 UNIDADES",
    "brand": "NACIONAL",
    "price": 6329.26
  },
  {
    "category": "Puerta",
    "code": "3/BRZ-1030",
    "description": "BOCALLAVE UNIV ACERO REDONDO HERRERO",
    "brand": "BRONZEN",
    "price": 2615.17
  },
  {
    "category": "Puerta",
    "code": "DD26312B",
    "description": "ZOCALO ALUMINIO BLANCO C/GOMA P/PUERTA 100CM",
    "brand": "DUODICO",
    "price": 7401.24
  },
  {
    "category": "Puerta",
    "code": "DD26312N",
    "description": "ZOCALO ALUMINIO NEGRO C/GOMA P/PUERTA 100CM",
    "brand": "DUODICO",
    "price": 7401.24
  },
  {
    "category": "Puerta",
    "code": "DD26312P",
    "description": "ZOCALO ALUMINIO PLATEADO C/GOMA P/PUERTA 100CM",
    "brand": "DUODICO",
    "price": 7401.24
  },
  {
    "category": "Remaches",
    "code": "DD49",
    "description": "REMACHADORA MANUAL PROFESIONAL COLOR VERDE",
    "brand": "DUODICO",
    "price": 12852.0
  },
  {
    "category": "Remaches",
    "code": "DD50",
    "description": "REMACHADORA PROFESIONAL COLOR NARANJA",
    "brand": "DUODICO",
    "price": 8467.2
  },
  {
    "category": "Remaches",
    "code": "DD1705",
    "description": "REMACHE POP ALUMINIO 3,5X8 MM X 1000",
    "brand": "DUODICO",
    "price": 11007.36
  },
  {
    "category": "Remaches",
    "code": "DD39",
    "description": "REMACHE POP ALUMINIO 4X10 MM X 1000",
    "brand": "DUODICO",
    "price": 14490.0
  },
  {
    "category": "Remaches",
    "code": "DD40",
    "description": "REMACHE POP ALUMINIO 4X8MM X 1000",
    "brand": "DUODICO",
    "price": 11434.5
  },
  {
    "category": "Ruedas",
    "code": "11/M06L",
    "description": "CONJ N°3 RUE P/MOSQUIT DIAM 25 PERNO LARGO A30",
    "brand": "RUEDAMAS",
    "price": 966.42
  },
  {
    "category": "Ruedas",
    "code": "11/Y40",
    "description": "RUEDA SIMPLE INT. SAMAK A30 / ME (R46)",
    "brand": "RUEDAMAS",
    "price": 5650.5
  },
  {
    "category": "Ruedas",
    "code": "11/Y40I",
    "description": "RUEDA SIMPLE ZAMAK A30 R46 - NEO",
    "brand": "RUEDAMAS",
    "price": 2838.82
  },
  {
    "category": "Ruedas",
    "code": "11/Y41",
    "description": "RUEDA DOBLE INT. SAMAK A30 / ME (R47)",
    "brand": "RUEDAMAS",
    "price": 8004.68
  },
  {
    "category": "Ruedas",
    "code": "11/Y41I",
    "description": "RUEDA DOBLE ZAMAK A30 R47 - NEO",
    "brand": "RUEDAMAS",
    "price": 4400.66
  },
  {
    "category": "Ruedas",
    "code": "5/HRYR46C",
    "description": "R46 RUEDA SIMPLE A30 ZAMAK",
    "brand": "SNSHINE",
    "price": 3693.84
  },
  {
    "category": "Ruedas",
    "code": "5/HRYR47MC",
    "description": "R47 RUEDA DOBLE AGUJA A30 - 400 KG X HJ",
    "brand": "SNSHINE",
    "price": 18142.74
  },
  {
    "category": "Ruedas",
    "code": "5/HRZR47C",
    "description": "R47 RUEDA DOBLE A30",
    "brand": "SNSHINE",
    "price": 4937.77
  },
  {
    "category": "Ruedas",
    "code": "13/CH3003-C",
    "description": "3003-CRX RODAMIENTO REGISTRABLE HERRERO (50)",
    "brand": "CHAMICAL",
    "price": 5851.78
  },
  {
    "category": "Ruedas",
    "code": "13/CH3023-C",
    "description": "3023 CRX RODAMIENTO REGIST. DOBLE HERRERO (20)",
    "brand": "CHAMICAL",
    "price": 11759.82
  },
  {
    "category": "Ruedas",
    "code": "11/M06F",
    "description": "CONJ N°3 RULEMAN NYLON N25C P/MOSQUITERO",
    "brand": "RUEDAMAS",
    "price": 878.19
  },
  {
    "category": "Ruedas",
    "code": "11/X02",
    "description": "RUEDA DE ACERO PARA PORTON 60MM DIAMETRO-CON BUJES,BULON Y TUERCA",
    "brand": "RUEDAMAS",
    "price": 6068.59
  },
  {
    "category": "Ruedas",
    "code": "11/Y01",
    "description": "RUEDA SIMPLE C/RUL - HERRERO (NEGRA)",
    "brand": "RUEDAMAS",
    "price": 301.92
  },
  {
    "category": "Ruedas",
    "code": "11/Y02",
    "description": "RUEDA DOBLE C/RUL - HERRERO (NEGRA)",
    "brand": "RUEDAMAS",
    "price": 457.07
  },
  {
    "category": "Ruedas",
    "code": "11/Y03",
    "description": "RUEDA SIMPLE BLINDADA - HERRERO (CONJ N°39) (NARANJA)",
    "brand": "RUEDAMAS",
    "price": 572.77
  },
  {
    "category": "Ruedas",
    "code": "11/Y04",
    "description": "RUEDA DOBLE BLINDADA - HERRERO (CONJ N°40) NARANJA",
    "brand": "RUEDAMAS",
    "price": 1040.59
  },
  {
    "category": "Ruedas",
    "code": "11/Y05",
    "description": "RUEDA REG. SIMPLE C/RUL (CAJA CHAPA) - HERRERO",
    "brand": "RUEDAMAS",
    "price": 1096.26
  },
  {
    "category": "Ruedas",
    "code": "11/Y06",
    "description": "RUEDA REG. SIMPLE BLINDADA - HERRERO (UDINE S)",
    "brand": "RUEDAMAS",
    "price": 1488.65
  },
  {
    "category": "Ruedas",
    "code": "11/Y07",
    "description": "RUEDA REG. DOBLE BLINDADA - HERRERO (UDINE D)",
    "brand": "RUEDAMAS",
    "price": 2368.39
  },
  {
    "category": "Ruedas",
    "code": "5/HRMR39DC",
    "description": "R39 DOBLE RUEDA HERRERO BLINDADA-NARANJA",
    "brand": "SNSHINE",
    "price": 1004.09
  },
  {
    "category": "Ruedas",
    "code": "5/HRMR39DR",
    "description": "UDINE DOBLE RUEDA HERRERO REGULABLE",
    "brand": "SNSHINE",
    "price": 1553.94
  },
  {
    "category": "Ruedas",
    "code": "5/HRMR39SC",
    "description": "R39 SIMPLE RUEDA HERRERO BLINDADA-NARANJA",
    "brand": "SNSHINE",
    "price": 537.89
  },
  {
    "category": "Ruedas",
    "code": "5/HRMR39SR",
    "description": "UDINE SIMPLE RUEDA HERRERO REGULABLE",
    "brand": "SNSHINE",
    "price": 1195.35
  },
  {
    "category": "Ruedas",
    "code": "5/HRMRCJ3C",
    "description": "CONJ 3 RUEDA MOSQUITERO CON RULEMAN Y EJE",
    "brand": "SNSHINE",
    "price": 836.74
  },
  {
    "category": "Ruedas",
    "code": "18/138",
    "description": "CONJ. 39 DOBLE C/RUL X1 (U.) TANIT",
    "brand": "TANIT",
    "price": 1227.25
  },
  {
    "category": "Ruedas",
    "code": "18/198",
    "description": "CONJ 2 C/RULM X1 TANIT",
    "brand": "TANIT",
    "price": 3261.03
  },
  {
    "category": "Ruedas",
    "code": "18/T31",
    "description": "CONJ. 39 SIMPLE C/RUL X1 (U.) TANIT",
    "brand": "TANIT",
    "price": 719.7
  },
  {
    "category": "Ruedas",
    "code": "21/2220",
    "description": "4 CONJUNTO N* 4 C/RULEMAN X1 AXAL",
    "brand": "AXAL",
    "price": 3490.76
  },
  {
    "category": "Ruedas",
    "code": "18/30",
    "description": "CONJ 4 C/RUL X1 TANIT",
    "brand": "TANIT",
    "price": 2028.32
  },
  {
    "category": "Ruedas",
    "code": "11/Y28",
    "description": "RUEDA SIMPLE CAJA PLASTICA- ROTONDA/MODENA 45",
    "brand": "RUEDAMAS",
    "price": 1817.3
  },
  {
    "category": "Ruedas",
    "code": "11/Y29",
    "description": "RUEDA DOBLE CAJA PLASTICA- ROTONDA/MODENA 45",
    "brand": "RUEDAMAS",
    "price": 2564.42
  },
  {
    "category": "Ruedas",
    "code": "11/Y30",
    "description": "RUEDA SIMPLE INT. SAMAK- ROTONDA/MODENA 45",
    "brand": "RUEDAMAS",
    "price": 2639.31
  },
  {
    "category": "Ruedas",
    "code": "11/Y31",
    "description": "RUEDA DOBLE INT. SAMAK-ROTONDA/MODENA 45",
    "brand": "RUEDAMAS",
    "price": 3752.49
  },
  {
    "category": "Ruedas",
    "code": "11/Y34",
    "description": "RUEDA SIMPLE INT SAMAK-TORINO-MET DEL",
    "brand": "RUEDAMAS",
    "price": 2946.37
  },
  {
    "category": "Ruedas",
    "code": "11/Y35",
    "description": "RUEDA DOBLE INT SAMAK TORINO MET DEL",
    "brand": "RUEDAMAS",
    "price": 4020.53
  },
  {
    "category": "Ruedas",
    "code": "5/HRMR48C",
    "description": "R48 RUEDA SIMPLE MODENA 45 ZAMAK",
    "brand": "SNSHINE",
    "price": 2301.04
  },
  {
    "category": "Ruedas",
    "code": "11/Y08",
    "description": "RUEDA SIMPLE CAJA PLASTICA-MODENA",
    "brand": "RUEDAMAS",
    "price": 1615.38
  },
  {
    "category": "Ruedas",
    "code": "11/Y09",
    "description": "RUEDA DOBLE CAJA PLASTICA-MODENA",
    "brand": "RUEDAMAS",
    "price": 2564.42
  },
  {
    "category": "Ruedas",
    "code": "11/Y10",
    "description": "RUEDA SIMPLE INT. SAMAK - MODENA (R40 SIMPLE)",
    "brand": "RUEDAMAS",
    "price": 2680.76
  },
  {
    "category": "Ruedas",
    "code": "11/Y10I",
    "description": "RUEDA SIMPLE ZAMAK - MODENA R40 - NEO",
    "brand": "RUEDAMAS",
    "price": 1807.44
  },
  {
    "category": "Ruedas",
    "code": "11/Y11",
    "description": "RUEDA DOBLE INT. SAMAK - MODENA (R42 DOBLE)",
    "brand": "RUEDAMAS",
    "price": 3752.49
  },
  {
    "category": "Ruedas",
    "code": "11/Y11I",
    "description": "RUEDA DOBLE ZAMAK - MODENA R42 - NEO",
    "brand": "RUEDAMAS",
    "price": 2691.5
  },
  {
    "category": "Ruedas",
    "code": "5/HRMR40C",
    "description": "R40 RUEDA SIMPLE MODENA 90 PLASTICA",
    "brand": "SNSHINE",
    "price": 1107.16
  },
  {
    "category": "Ruedas",
    "code": "5/HRMR40ZC",
    "description": "R40 RUEDA SIMPLE MODENA 90 ZAMAK",
    "brand": "SNSHINE",
    "price": 1937.67
  },
  {
    "category": "Ruedas",
    "code": "5/HRMR42MC",
    "description": "R42 RUEDA DOBLE-MULTILINEA-AGUJA 200KG X HJ",
    "brand": "SNSHINE",
    "price": 12829.5
  },
  {
    "category": "Ruedas",
    "code": "5/HRYR40D",
    "description": "R40 RUEDA SIMPLE REGULABLE PLASTICA ECO",
    "brand": "SNSHINE",
    "price": 760.87
  },
  {
    "category": "Ruedas",
    "code": "18/5024",
    "description": "R-39 MONZA I X20 (U.) TANIT",
    "brand": "TANIT",
    "price": 1700.38
  },
  {
    "category": "Ruedas",
    "code": "18/5035",
    "description": "R-39 MONZA II X 1 (U.) TANIT",
    "brand": "TANIT",
    "price": 2616.49
  },
  {
    "category": "Ruedas",
    "code": "11/G38A",
    "description": "KIT \"MR PLUS\" 2.0",
    "brand": "RUEDAMAS",
    "price": 22191.75
  },
  {
    "category": "Ruedas",
    "code": "11/G38B",
    "description": "KIT \"MR PLUS\" STD.",
    "brand": "RUEDAMAS",
    "price": 7886.79
  },
  {
    "category": "Ruedas",
    "code": "11/G39A2",
    "description": "KIT MR PLUS 2.0 COMPLETO X 2MTS ANOD NAT",
    "brand": "RUEDAMAS",
    "price": 81262.1
  },
  {
    "category": "Ruedas",
    "code": "11/G39A3",
    "description": "KIT MRPLUS 2.0 COMPLETO X 3MTS ANOD NAT",
    "brand": "RUEDAMAS",
    "price": 107364.4
  },
  {
    "category": "Ruedas",
    "code": "11/G39AM2",
    "description": "KIT COMPLE. MR PLUS 2.0 X 2MTS MICROTEXT.",
    "brand": "RUEDAMAS",
    "price": 84271.81
  },
  {
    "category": "Ruedas",
    "code": "11/G39AM3",
    "description": "KIT COMPL. \"MR PLUS\" 2.0 X 3MTS MICROTEXT",
    "brand": "RUEDAMAS",
    "price": 111340.87
  },
  {
    "category": "Ruedas",
    "code": "11/G39N2",
    "description": "KIT COMPLETO \"MR PLUS\" 2.0 X 2MTS ANOD. NEGRO",
    "brand": "RUEDAMAS",
    "price": 92010.94
  },
  {
    "category": "Ruedas",
    "code": "11/G39N3",
    "description": "KIT COMPLETO \"MR PLUS\" 2.0 X 3MTS ANOD. NEGRO",
    "brand": "RUEDAMAS",
    "price": 122745.46
  },
  {
    "category": "Ruedas",
    "code": "11/H02VG3",
    "description": "RIEL SUP. ART. 164 BIS Hº GALV. X3MTS.",
    "brand": "RUEDAMAS",
    "price": 19598.61
  },
  {
    "category": "Ruedas",
    "code": "11/R27",
    "description": "TAPA CENEFA GRIS",
    "brand": "RUEDAMAS",
    "price": 866.47
  },
  {
    "category": "Ruedas",
    "code": "11/R29",
    "description": "SOPORTE PARED LARGO MR PLUS ANOD. NAT.",
    "brand": "RUEDAMAS",
    "price": 3369.98
  },
  {
    "category": "Ruedas",
    "code": "11/R296",
    "description": "SOPORTE PARED CORTO MR PLUS ANOD. NAT.",
    "brand": "RUEDAMAS",
    "price": 2876.86
  },
  {
    "category": "Ruedas",
    "code": "7/20012",
    "description": "CARRO PP DOBLE CON RUEDA Y BOLILLERO-VERDE X1",
    "brand": "NACIONAL",
    "price": 536.37
  },
  {
    "category": "Ruedas",
    "code": "7/20013",
    "description": "CARRO PLASTICO DOBLE CON RUEDA Y EJE P-ROJO X1",
    "brand": "NACIONAL",
    "price": 104.36
  },
  {
    "category": "Ruedas",
    "code": "7/20015",
    "description": "CARRO PP SIMPLE CON RUEDA Y BOLILLERO-VERDE X1",
    "brand": "NACIONAL",
    "price": 266.21
  },
  {
    "category": "Ruedas",
    "code": "7/20016",
    "description": "CARRO PLASTICO SIMPLE CON RUEDA Y EJE ROJO X1",
    "brand": "NACIONAL",
    "price": 52.19
  },
  {
    "category": "Ruedas",
    "code": "7/20018",
    "description": "CONJUNTO 3 (RUEDA MOSQ.) X 50 SIN RULEMAN",
    "brand": "NACIONAL",
    "price": 23378.1
  },
  {
    "category": "Selladores",
    "code": "DD1001",
    "description": "PISTOLA FASTIX PLAT-CHAPA",
    "brand": "DUODICO",
    "price": 3034.71
  },
  {
    "category": "Selladores",
    "code": "DD1106",
    "description": "PISTOLA FASTIX AZUL-CHAPA",
    "brand": "DUODICO",
    "price": 2070.18
  },
  {
    "category": "Selladores",
    "code": "DD51",
    "description": "PISTOLA APLICADORA SILICONA SALCHICHA COLOR NARANJA",
    "brand": "DUODICO",
    "price": 19580.4
  },
  {
    "category": "Selladores",
    "code": "DD52",
    "description": "PISTOLA APLICADOR DE SILICONA CARTUCHO COLOR NARANJA",
    "brand": "DUODICO",
    "price": 10458.0
  },
  {
    "category": "Selladores",
    "code": "DD53",
    "description": "PISTOLA APLICADORA SILICONA SALCHICA COLOR NEGRA",
    "brand": "DUODICO",
    "price": 9601.2
  },
  {
    "category": "Selladores",
    "code": "DD1SNN",
    "description": "SILICONA NEUTRA NEGRA OFERTA",
    "brand": "DUODICO",
    "price": 2254.0
  },
  {
    "category": "Selladores",
    "code": "DDPS03B",
    "description": "SALCHICHA POLIURETANICA BLANCA",
    "brand": "DUODICO",
    "price": 10566.49
  },
  {
    "category": "Selladores",
    "code": "DDPS03G",
    "description": "SALCHICHA POLIURETANICA GRIS",
    "brand": "DUODICO",
    "price": 10566.49
  },
  {
    "category": "Selladores",
    "code": "DDPS03N",
    "description": "SALCHICHA POLIURETANICA NEGRA",
    "brand": "DUODICO",
    "price": 10566.49
  },
  {
    "category": "Selladores",
    "code": "DDSS1",
    "description": "SILICONA ACETICA TRANSPARENTE OFERTA",
    "brand": "DUODICO",
    "price": 1344.0
  },
  {
    "category": "Selladores",
    "code": "DDSS2",
    "description": "SILICONA ACETICA BLANCA OFERTA",
    "brand": "DUODICO",
    "price": 1344.0
  },
  {
    "category": "Selladores",
    "code": "DDSS3",
    "description": "SILICONA ACETICA NEGRA OFERTA",
    "brand": "DUODICO",
    "price": 1344.0
  },
  {
    "category": "Selladores",
    "code": "DD3102",
    "description": "TELA MOSQUERA 1 X 30METROS-26MM -COLOR NEGRO",
    "brand": "DUODICO",
    "price": 142022.16
  },
  {
    "category": "Selladores",
    "code": "DD3103",
    "description": "TELA MOSQUERA 1.2 X 30METROS-26MM -COLOR NEGRO",
    "brand": "DUODICO",
    "price": 170428.86
  },
  {
    "category": "Selladores",
    "code": "DD3104",
    "description": "TELA MOSQUERA 1.5 X 30METROS-26MM -COLOR NEGRO",
    "brand": "DUODICO",
    "price": 213030.97
  },
  {
    "category": "Selladores",
    "code": "T100",
    "description": "TELA MOSQUITERA DUO DICO 100CM X30M 0.23MM",
    "brand": "DUODICO",
    "price": 124309.08
  },
  {
    "category": "Selladores",
    "code": "T110",
    "description": "TELA MOSQUITERA DUO DICO 110CM X30M 0.23MM",
    "brand": "DUODICO",
    "price": 136739.99
  },
  {
    "category": "Selladores",
    "code": "T120",
    "description": "TELA MOSQUITERA DUO DICO 120CM X30M 0.23MM",
    "brand": "DUODICO",
    "price": 149170.9
  },
  {
    "category": "Selladores",
    "code": "T150",
    "description": "TELA MOSQUITERA DUO DICO 150CM X30M 0.23MM",
    "brand": "DUODICO",
    "price": 186463.62
  },
  {
    "category": "Selladores",
    "code": "T180",
    "description": "TELA MOSQUITERA DUO DICO 180CM X30M 0.23MM",
    "brand": "DUODICO",
    "price": 223756.34
  },
  {
    "category": "Selladores",
    "code": "T60",
    "description": "TELA MOSQUITERA DUO DICO 60CM X30M 0.23MM",
    "brand": "DUODICO",
    "price": 74585.45
  },
  {
    "category": "Selladores",
    "code": "T70",
    "description": "TELA MOSQUITERA DUO DICO 70CM X30M 0.23MM",
    "brand": "DUODICO",
    "price": 87016.36
  },
  {
    "category": "Selladores",
    "code": "T80",
    "description": "TELA MOSQUITERA DUO DICO 80CM X30M 0.23MM",
    "brand": "DUODICO",
    "price": 99447.26
  },
  {
    "category": "Selladores",
    "code": "T90",
    "description": "TELA MOSQUITERA DUO DICO 90CM X30M 0.23MM",
    "brand": "DUODICO",
    "price": 111878.17
  },
  {
    "category": "Tornillos",
    "code": "21/0661",
    "description": "AGR CLAVO ROSCADO CABEZA CHATA/200 AXAL",
    "brand": "AXAL",
    "price": 37366.22
  },
  {
    "category": "Tornillos",
    "code": "18/64",
    "description": "PARTE AGR X200 (U.) TANIT",
    "brand": "TANIT",
    "price": 21803.36
  },
  {
    "category": "Tornillos",
    "code": "21/2221",
    "description": "TORNILLO LK X 500 (T21) AXAL",
    "brand": "AXAL",
    "price": 21150.67
  },
  {
    "category": "Tornillos",
    "code": "DDT1",
    "description": "TORNILLOS 7/16 X6 X1000",
    "brand": "DUODICO",
    "price": 10200.96
  },
  {
    "category": "Tornillos",
    "code": "DDT2",
    "description": "TORNILLO 10X38 PUNTA MECHA X 250 UNID",
    "brand": "DUODICO",
    "price": 8416.8
  },
  {
    "category": "Tornillos",
    "code": "DDT3",
    "description": "TORNILLO 10 X38 PUNTA AGUJA X250 UNID",
    "brand": "DUODICO",
    "price": 6652.8
  },
  {
    "category": "Tornillos",
    "code": "12/T2",
    "description": "TORNILLO PARQUER 10X38X200",
    "brand": "NACIONAL",
    "price": 7996.8
  },
  {
    "category": "Tornillos",
    "code": "12/T3",
    "description": "BULON TIRAFONDO 1/4X2 X100",
    "brand": "NACIONAL",
    "price": 11733.4
  },
  {
    "category": "Tornillos",
    "code": "12/T4",
    "description": "TORNILLO PARQUER 10X50 X200",
    "brand": "NACIONAL",
    "price": 11781.0
  },
  {
    "category": "Vario",
    "code": "LF001",
    "description": "CARRETA PLEGABLE PARA CAJAS",
    "brand": "DUODICO",
    "price": 169432.2
  },
  {
    "category": "Vario",
    "code": "YX1920",
    "description": "INFLADOR-ARRANCADOR PORTATIL",
    "brand": "DUODICO",
    "price": 110859.84
  }
].map((product, index) => ({
  id: index + 1,
  ...product
}));

let order = [];

const $ = (selector) => document.querySelector(selector);
const money = (value) => new Intl.NumberFormat("es-AR", {
  style: "currency", currency: "ARS", minimumFractionDigits: 2
}).format(Number(value) || 0);

function setupFilters() {
  const categories = [...new Set(products.map(p => p.category))].sort();
  const brands = [...new Set(products.map(p => p.brand))].sort();

  categories.forEach(category => $("#category-filter").add(new Option(category, category)));
  brands.forEach(brand => $("#brand-filter").add(new Option(brand, brand)));
}

function renderProducts() {
  const search = $("#search").value.trim().toLowerCase();
  const category = $("#category-filter").value;
  const brand = $("#brand-filter").value;

  const filtered = products.filter(product => {
    const matchesText = [product.code, product.description, product.brand]
      .some(value => value.toLowerCase().includes(search));
    return matchesText &&
      (!category || product.category === category) &&
      (!brand || product.brand === brand);
  });

  $("#results-count").textContent = `${filtered.length} de ${products.length} productos`;
  $("#products-body").innerHTML = filtered.map(product => `
    <tr>
      <td>${product.code}</td>
      <td>${product.description}</td>
      <td>${product.brand}</td>
      <td class="product-price">${money(product.price)}</td>
      <td><button class="add-button" data-add="${product.id}">Agregar +</button></td>
    </tr>
  `).join("") || `<tr><td colspan="5" class="empty">No se encontraron productos.</td></tr>`;
}

function addToOrder(productId) {
  const product = products.find(item => item.id === productId);
  const existing = order.find(item => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    order.push({ ...product, quantity: 1, unitPrice: product.price });
  }
  renderOrder();
}

function renderOrder() {
  $("#order-count").textContent = order.reduce((sum, item) => sum + item.quantity, 0);

  if (order.length === 0) {
    $("#order-body").innerHTML = `<tr><td colspan="6" class="empty">Todavía no agregaste productos.</td></tr>`;
  } else {
    $("#order-body").innerHTML = order.map(item => `
      <tr>
        <td><strong>${item.code}</strong><br>${item.description}</td>
        <td>${item.brand}</td>
        <td><input class="price-input" type="number" min="0" step="0.01" value="${item.unitPrice}" data-price="${item.id}" aria-label="Precio unitario"></td>
        <td><input class="qty-input" type="number" min="1" step="1" value="${item.quantity}" data-quantity="${item.id}" aria-label="Cantidad"></td>
        <td class="subtotal">${money(item.unitPrice * item.quantity)}</td>
        <td><button class="remove-button" data-remove="${item.id}" aria-label="Quitar producto">Quitar</button></td>
      </tr>
    `).join("");
  }

  const total = order.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  $("#order-total").textContent = money(total);
}

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const removeButton = event.target.closest("[data-remove]");
  const tab = event.target.closest("[data-tab]");

  if (addButton) addToOrder(Number(addButton.dataset.add));

  if (removeButton) {
    order = order.filter(item => item.id !== Number(removeButton.dataset.remove));
    renderOrder();
  }

  if (tab) {
    document.querySelectorAll(".tab").forEach(button => button.classList.remove("active"));
    document.querySelectorAll(".panel").forEach(panel => panel.classList.remove("active"));
    tab.classList.add("active");
    $("#" + tab.dataset.tab).classList.add("active");
  }
});

$("#order-body").addEventListener("change", (event) => {
  const priceId = event.target.dataset.price;
  const quantityId = event.target.dataset.quantity;

  if (priceId) {
    const item = order.find(product => product.id === Number(priceId));
    item.unitPrice = Math.max(0, Number(event.target.value) || 0);
  }

  if (quantityId) {
    const item = order.find(product => product.id === Number(quantityId));
    item.quantity = Math.max(1, Math.floor(Number(event.target.value) || 1));
  }

  renderOrder();
});

$("#search").addEventListener("input", renderProducts);
$("#category-filter").addEventListener("change", renderProducts);
$("#brand-filter").addEventListener("change", renderProducts);

$("#clear-order").addEventListener("click", () => {
  if (order.length && confirm("¿Querés vaciar toda la nota de pedido?")) {
    order = [];
    renderOrder();
  }
});

$("#print-order").addEventListener("click", () => window.print());

$("#order-date").value = new Date().toISOString().slice(0, 10);

setupFilters();
renderProducts();
renderOrder();
