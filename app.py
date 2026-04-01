from flask import Flask, render_template, request, redirect

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/si')
def si():
    return render_template('si.html')

@app.route('/no1')
def no1():
    return render_template('no1.html')

@app.route('/no2')
def no2():
    return render_template('no2.html')

@app.route('/guardar_contacto', methods=['POST'])
def guardar_contacto():
    nombre = request.form['nombre']
    telefono = request.form['telefono']
    print(f"Nombre: {nombre}, Teléfono: {telefono}")
    return redirect('/')

if __name__ == '__main__':
    app.run(debug=True)