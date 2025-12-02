from flask import Flask, jsonify, request
from flask_cors import CORS
from database_wrapper import DatabaseWrapper

app = Flask(__name__)
CORS(app)

#credenziali del db Aiven
db = DatabaseWrapper(
    host= "mysql-3c90aa46-marco-f6be.e.aivencloud.com",
    user= "avnadmin",
    password= "AVNS_itNyDM6svTTUZkOtb14",
    database= "Spesa",
    port= 20246
)

#restituisce tutta la lista
@app.route("/spesa", methods=["GET"])
def get_spesa():
    lista = db.get_lista_spesa()
    return jsonify(lista)

#aggiunge un elemento
@app.route("/spesa", methods=["POST"])
def aggiungi_spesa():
    dati = request.json           #prende il JSON inviato da Angular
    elemento = dati["elemento"]   #lo mettiamo in una variabile
    db.aggiungi_elemento(elemento)
    return jsonify({"msg": "Aggiunto"})

# ESERCIZIO 2: Route per eliminare un singolo elemento
# <int:id_elemento> cattura il numero passato nell'URL (es: /spesa/5)
@app.route("/spesa/<int:id_elemento>", methods=["DELETE"])
def elimina_spesa(id_elemento):
    db.elimina_elemento(id_elemento)
    return jsonify({"msg": "Elemento eliminato"})

# ESERCIZIO 3: Route per svuotare tutto
@app.route("/spesa/svuota", methods=["DELETE"])
def svuota_tutto():
    db.svuota_lista()
    return jsonify({"msg": "Lista svuotata completamente"})

if __name__ == '__main__':
    app.run(debug=True)