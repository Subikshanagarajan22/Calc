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
