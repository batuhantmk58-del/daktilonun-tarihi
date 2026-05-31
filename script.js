const text =
"Daktilo yalnızca bir yazı aracı değildir. Düşüncelerin mekanik ritimle kağıda işlendiği, yazının karakter kazandığı eşsiz bir kültürdür.";

let index = 0;

function typeWriter() {

    if (index < text.length) {

        document.getElementById("typing-text").innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter, 40);

    }

}

window.onload = typeWriter;