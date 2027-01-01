from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html') #тут основы html и css

    return render_template('style.css') #тут основы html и css

    return render_template('index-about.html') #тут основы html и css

if __name__ == '__main__':
    app.run(debug=True)
