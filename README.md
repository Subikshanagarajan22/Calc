# Ex.06 Design of a Standard Calculator
## Date:08.12.2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
calculator.html

<html>
    <head>
        <h1>SUBIKSHA(26019133)</h1>
        <title>CALCULATOR</title>
        <link href="calculator.css" rel="stylesheet">
        <script src="calculator.js"></script>
    </head>
    <body>
        <div class="cal">
            <input type="text" id="display" disabled>
            <br><br>

            <button onclick="append('1')">1</button>
            <button onclick="append('2')">2</button>
            <button onclick="append('3')">3</button>
            <button onclick="append('+')">+</button><br>

            <button onclick="append('4')">4</button>
            <button onclick="append('5')">5</button>
            <button onclick="append('6')">6</button>
            <button onclick="append('-')">-</button><br>

            <button onclick="append('7')">7</button>
            <button onclick="append('8')">8</button>
            <button onclick="append('9')">9</button>
            <button onclick="append('*')">*</button><br>

            <button onclick="Aclear()">AC</button> 
            <button onclick="append('0')">0</button>
            <button onclick="append('%')">%</button>
            <button onclick="cal()">=</button>
        </div>
      </body>
</html>

calculator.css

.cal
{
    width: 180px;
    padding:20px;
    border: 2px solid black;
    gap: 15px;
    background:linear-gradient(purple,pink,red);
    border-radius: 3px ;
}
button
{
    border:100% solid black;
    border-radius: 5px;
    padding: 10px;
    font-size: 100%;
    width:40px;
    height:48px;
    box-shadow: 2px 3px black;
}

calculator.js

function append(ch)
{
    var display = document.getElementById("display").value += ch;
}

function cal()
{
    var expr=document.getElementById("display").value;
    document.getElementById("display").value=eval(expr);
}

function Aclear()
{
    document.getElementById("display").value = "";
}

```

## OUTPUT:
![alt text](image.png)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
