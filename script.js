$(document).ready(function(){

    // Array used as Stack
    var stack = [];

    // Push (Register)
    $("#register").click(function(){

        var name = $("#name").val();
        var age = $("#age").val();
        var email = $("#email").val();

        if(name == "" || age == "" || email == ""){
            alert("Fill all fields");
            return;
        }

        stack.push({
            name: name,
            age: age,
            email: email
        });

        display();

        $("#name").val("");
        $("#age").val("");
        $("#email").val("");
    });

    // Pop (Remove last)
    $("#remove").click(function(){

        if(stack.length == 0){
            alert("Stack is empty");
            return;
        }

        stack.pop();
        display();
    });

    function display(){
        $("#output").html("");

        for(var i = stack.length - 1; i >= 0; i--){
            $("#output").append(
                "Name: " + stack[i].name +
                ", Age: " + stack[i].age +
                ", Email: " + stack[i].email + "<br>"
            );
        }
    }

});