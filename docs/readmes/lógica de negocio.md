# Taller de Programación en NestJS


# Descripción del proyecto "INDESISION"
Es una página web que funciona como un sistema de recomendación de outfits. Los usuarios se registran en la plataforma y agregan sus prendas. Luego, tomando en cuenta diferentes factores como el clima del día, la ocasión y las preferencias del usuario, el sistema crea outfits personalizados.

## Flujo del sistema
- Un usuario se registra y agrega sus prendas en la tabla clothes.
- Cada prenda pertenece a una categoría y puede tener varios estilos (clothes_styles).

- Luego, el usuario realiza una petición de outfit en la tabla ocasions_requests, indicando la ocasión y una breve descripción de lo que quiere. 
- Para esta petición también se toma en cuenta la información del clima obtenida desde la API de Weather.

- Con base en estos datos, el sistema genera un outfit en la tabla outfits, compuesto por varias prendas asociadas en clothes_styles.

- Finalmente, el usuario puede marcar sus outfits favoritos en la tabla favorites.

## Identidades (tablas / entidades principales / debiles)

- Users

PK: id_user

Campos representativos: name, email, password, date

Descripción: Usuarios registrados en la plataforma. Autentican y poseen prendas, peticiones y favoritos.

- Categories

PK: id_category

Campos representativos: called (nombre de la categoría)

Descripción: Categorías de prenda (camisa, pantalón, falda, etc.).

- Styles

PK: id_style

Campos representativos: called (nombre del estilo)

Descripción: Estilos posibles (casual, formal, fiesta, invierno, etc.).

- Clothes

PK: id_clothe (o id_clothes)

FK: id_user → Users.id_user

FK: id_category → Categories.id_category

Campos: description, image_url

Descripción: Prendas subidas por los usuarios. Pertenecen a una categoría y se relacionan con estilos mediante Clothes_Styles.

- Clothes_Styles (tabla intermedia N:M)

PK compuesta: (id_clothe, id_style)

FK: id_clothe → Clothes.id_clothe

FK: id_style → Styles.id_style

Descripción: Relaciona prendas con estilos (una prenda puede tener varios estilos; un estilo puede aplicarse a muchas prendas).

- Occasions

PK: id_occasion

Campos: called (nombre de la ocasión: boda, reunión, fiesta, etc.)

Descripción: Listado de ocasiones/propósitos para peticiones de outfit.

- Requests (en tu diagrama aparece como Requests)

PK: id_request

FK: id_user → Users.id_user

Campos: weather_api (dato traído/guardado de la API de clima), date, description

Descripción: Peticiones de outfit creadas por el usuario; incluyen descripción y referencia al clima.

- Occasions_Requests (tabla intermedia N:M)

PK compuesta: (id_occasion, id_request)

FK: id_occasion → Occasions.id_occasion

FK: id_request → Requests.id_request

Descripción: Relaciona una petición con una o varias ocasiones (permite asociar múltiples etiquetas de ocasión a una petición si lo deseas).

- Outfits

PK: id_outfit

FK: id_request → Requests.id_request (outfit generado para una petición)

Campos: called (nombre del outfit), date

Descripción: Outfits generados/creados por el sistema o por usuario en respuesta a una petición.

- Outfits_Clothes (tabla intermedia N:M)

PK compuesta: (id_clothes, id_outfit) (en la imagen el orden puede variar)

FK: id_clothes → Clothes.id_clothe

FK: id_outfit → Outfits.id_outfit

Descripción: Indica qué prendas componen cada outfit.

- Favorites

PK compuesta: (id_user, id_outfit)

FK: id_outfit → Outfits.id_outfit

FK: id_user → Users.id_user

Descripción: Relación que guarda qué outfits cada usuario marcó como favorito.
# Rutas

- ## Autenticación / Usuarios

POST /api/v1/auth/register → registrar usuario

POST /api/v1/auth/login → login

GET /api/v1/users/:id → ver usuario

PUT /api/v1/users/:id → actualizar usuario

- ## Categorías

GET /api/v1/categories → listar

POST /api/v1/categories → crear

GET /api/v1/categories/:id → detalle

PUT /api/v1/categories/:id → actualizar

DELETE /api/v1/categories/:id → eliminar

- ## Estilos

GET /api/v1/styles → listar

POST /api/v1/styles → crear

GET /api/v1/styles/:id → detalle

PUT /api/v1/styles/:id → actualizar

DELETE /api/v1/styles/:id → eliminar

- ## Prendas (Clothes)

POST /api/v1/clothes → subir prenda

GET /api/v1/clothes/:id → detalle prenda

PUT /api/v1/clothes/:id → actualizar

DELETE /api/v1/clothes/:id → eliminar

GET /api/v1/users/:id_user/clothes → armario de usuario

- ## Relación Prendas–Estilos

GET /api/v1/clothes/:id_clothe/styles → listar estilos de una prenda

POST /api/v1/clothes/:id_clothe/styles → añadir estilos

DELETE /api/v1/clothes/:id_clothe/styles/:id_style → quitar estilo

- ## Ocasiones

GET /api/v1/occasions → listar

POST /api/v1/occasions → crear

- ## Peticiones (Requests)

POST /api/v1/requests → crear petición (clima + ocasión)

GET /api/v1/requests/:id → detalle petición

GET /api/v1/users/:id_user/requests → listar peticiones usuario

- ## Outfits

POST /api/v1/outfits → crear outfit manual

POST /api/v1/outfits/generate → generar outfit automático

GET /api/v1/outfits/:id → ver outfit

PUT /api/v1/outfits/:id → actualizar outfit

DELETE /api/v1/outfits/:id → eliminar

- ## Relación Outfits–Prendas

GET /api/v1/outfits/:id_outfit/clothes → listar prendas de outfit

POST /api/v1/outfits/:id_outfit/clothes → añadir prendas

DELETE /api/v1/outfits/:id_outfit/clothes/:id_clothe → quitar prenda

- ##  Favoritos

POST /api/v1/outfits/:id_outfit/favorite → marcar favorito

DELETE /api/v1/outfits/:id_outfit/favorite → quitar favorito

GET /api/v1/users/:id_user/favorites → listar favoritos del usuario



