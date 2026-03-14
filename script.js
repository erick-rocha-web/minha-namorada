/* ---------------- SCROLL REVEAL ---------------- */

const reveals = document.querySelectorAll(".reveal")

function revealOnScroll() {

    const windowHeight = window.innerHeight

    reveals.forEach(el => {

        const elementTop = el.getBoundingClientRect().top
        const revealPoint = 120

        if (elementTop < windowHeight - revealPoint) {
            el.classList.add("active")
        } else {
            el.classList.remove("active")
        }

    })

}

window.addEventListener("scroll", revealOnScroll)



/* ---------------- HISTÓRIA DOS MESES ---------------- */

const months = document.querySelectorAll(".month")
const text = document.getElementById("timeline-content")

const stories = {

    set: `Tudo começou no dia 3 de setembro. Uma amiga nossa em comum acabou me passando o seu Instagram. Eu lembro que fiquei olhando seu perfil por alguns minutos antes de criar coragem para mandar a primeira mensagem. Eu estava curioso, um pouco nervoso também, mas algo dentro de mim dizia que eu deveria tentar.

        Depois de algumas conversas, que aos poucos foram ficando cada vez mais naturais, decidimos marcar nosso primeiro encontro. Combinamos de nos encontrar no sábado, dia 6, no Shopping JK aqui de Taguatinga. A ideia era ir juntos em um Escape Room, algo diferente, divertido e que talvez ajudasse a quebrar o gelo entre duas pessoas que ainda estavam se conhecendo.

        No dia do encontro eu cheguei no shopping às 19:00, como tínhamos combinado. Eu estava nervoso, andando de um lado para o outro, olhando o celular de tempos em tempos. Os minutos começaram a passar… 19:10, 19:30, 20:00… e nada de você chegar.

        Confesso que naquele momento eu comecei a ficar preocupado. Eu pensei que talvez você tivesse desistido ou que eu ia acabar levando um bolo. Eu fiquei lá esperando por mais de uma hora e meia, tentando manter a calma, mas por dentro meu coração estava acelerado.

        Então, quando já passava de 20:30, eu finalmente te vi chegando.

        Naquele momento meu coração simplesmente disparou. Você era ainda mais linda pessoalmente do que nas fotos. E eu, que sempre tive um pouco de insegurança com minha aparência, fiquei pensando se você ia me achar bonito também. Eu estava nervoso, tentando parecer tranquilo, mas por dentro estava uma mistura enorme de ansiedade e felicidade.

        Eu percebi que você também estava nervosa. Isso, de alguma forma, me deixou um pouco mais confortável. Era como se nós dois estivéssemos tentando lidar com aquele momento novo ao mesmo tempo.

        Eu perguntei se você queria ir direto para o Escape Room ou se preferia tomar um sorvete primeiro para conversar um pouco. Você acabou recusando o sorvete, então seguimos direto para o jogo.

        Chegando lá, escolhemos a sala e tivemos que esperar um pouco antes de poder entrar. Durante essa espera começamos a conversar mais. Eu decidi tentar mostrar um pouco do meu lado mais brincalhão, fazendo algumas piadas para quebrar o clima de nervosismo.

        Foi aí que eu descobri uma coisa que até hoje eu acho engraçada: você nunca tinha assistido Quarteto Fantástico… e nem sequer tinha ouvido falar.

        Eu lembro que comecei a fazer algumas piadas sobre isso, meio que fingindo indignação, e você começou a rir. Aquilo foi importante para mim, porque naquele momento eu percebi que a conversa estava fluindo e que a gente estava conseguindo se divertir juntos.

        Quando finalmente entramos na sala do Escape Room, a situação ficou ainda mais engraçada. Logo no começo do jogo eu fui acorrentado de um lado da sala, enquanto você ficou acorrentada do outro lado.

        Passamos praticamente uma hora inteira tentando resolver os enigmas, fazendo piadas sobre como a gente talvez não fosse tão bom naquele tipo de jogo quanto imaginávamos. Entre tentativas, erros e risadas, a gente acabou se perdendo completamente dentro do desafio.

        Mas, de alguma forma, aquilo acabou tornando tudo mais leve. A gente conversou bastante, riu bastante e começou a se sentir cada vez mais confortável um com o outro.

        Quando saímos da sala, algo muito simples aconteceu… mas que para nós significou muito.

        Nós começamos a andar de mãos dadas.

        Pode parecer uma coisa pequena para quem vê de fora, mas naquele momento foi algo muito especial. Era como se, mesmo sem dizer nada diretamente, a gente estivesse mostrando que aquele encontro tinha sido diferente.

        Infelizmente já estava ficando tarde e sua irmã já estava te chamando para ir embora. Então começamos a caminhar pelo shopping em direção à saída, conversando mais um pouco.

        Durante essa conversa você descobriu que eu sou católico, e então me convidou para ir à igreja com você no dia seguinte. Eu aceitei praticamente sem pensar duas vezes. A verdade é que naquele momento eu já estava completamente encantado por você.

        Quando chegamos na saída do shopping, sua irmã te chamou. Nós nos despedimos… e naquele momento aconteceu nosso primeiro selinho.

        Foi algo simples, rápido… mas que ficou marcado na minha memória.

        Depois disso aconteceu uma coisa que me deixou ainda mais feliz. Nossa amiga em comum acabou me mandando prints da conversa de vocês duas, contando o que você tinha achado do encontro.

        E ali tinha algo que fez meu coração quase sair pela boca: um elogio sobre a minha aparência.

        Eu lembro que fiquei extremamente feliz naquele momento. Foi uma sensação boba talvez, mas muito verdadeira.

        Mas setembro ainda tinha mais um momento muito especial guardado para nós.

        No final do mês aconteceu um retiro da igreja, que duraria o fim de semana inteiro. Você me convidou para ir, e eu aceitei.

        Sinceramente… aquele acabou sendo um dos melhores fins de semana da minha vida inteira.

        Foi um fim de semana intenso: acordar cedo, ficar sem celular, passar o dia inteiro em atividades, reflexões e convivência com outras pessoas. Mas, ao mesmo tempo, foi um período que me fez muito bem.

        Eu fiz várias amizades novas, conheci muita gente da igreja e até entrei para o grupo jovem. Mais do que isso, eu senti que estava me reaproximando de Deus de uma forma que eu realmente precisava naquele momento da minha vida.

        Te ver ali também tornava tudo mais especial, mesmo que a gente não passasse tanto tempo junto quanto eu gostaria, já que você estava na organização do retiro.

        Durante o evento teve até uma espécie de gincana entre os grupos, e o meu grupo acabou sendo o campeão. Além disso, era também o grupo mais animado de todos, o que deixou tudo ainda mais divertido.

        Mas o momento mais marcante daquele retiro aconteceu no último dia.

        Teve uma apresentação falando sobre a importância da família. No final dessa apresentação, cada pessoa recebeu uma caixinha com algumas lembranças enviadas por familiares: fotos, cartas e pequenos mimos.

        Eu não fazia ideia do que estava por vir.

        Quando abri a minha caixa, percebi que você tinha feito algo que eu nunca teria imaginado.

        Além de escrever uma cartinha para mim, você também tinha conseguido cartas de algumas pessoas da minha família. Pessoas que, na verdade, quase nunca conversavam comigo.

        Mas o que mais me marcou foi quando eu vi algumas fotos de quando eu era criança… e principalmente uma foto do meu avô, que já faleceu e que foi uma das figuras mais importantes da minha vida.

        Naquele momento eu simplesmente desabei.

        Quando eu vi a foto dele, eu comecei a chorar… mas chorar de verdade. Foi uma mistura de saudade, emoção e surpresa.

        E então você veio e me abraçou.

        Eu não estava esperando nada daquilo. Aquela demonstração de cuidado, de atenção com a minha história, com a minha família… aquilo me tocou de uma forma muito profunda.

        Mas as surpresas ainda não tinham acabado.

        Quando chegou a hora de voltar para casa, você veio comigo. E quando entramos no meu quarto… eu encontrei algo que eu também nunca vou esquecer.

        Você tinha combinado com a minha mãe para decorar o meu quarto inteiro.

        Havia mais fotos espalhadas, algumas inclusive nossas, bilhetes escritos por cada um dos meus irmãos, mensagens do meu cunhado, dos meus pais… além de algumas comidinhas.

        Eu fiquei completamente sem palavras.

        Naquele momento eu percebi uma coisa muito importante: você não estava apenas entrando na minha vida… você estava se conectando com tudo aquilo que faz parte de mim.

        E olhando para trás hoje, eu percebo que setembro foi apenas o começo de algo muito maior.

        Foi o mês em que nos conhecemos, o mês do nosso primeiro encontro, do nosso primeiro selinho, das primeiras conversas longas… e também o mês em que eu comecei a perceber que você era alguém realmente especial.

        E, sem saber exatamente como tudo iria acontecer, foi ali que a nossa história começou a ser escrita.`,

    out: `Outubro de 2025 foi o mês em que aquilo que estava nascendo entre nós deixou de ser apenas uma possibilidade e se tornou algo oficial. Foi o mês em que eu tomei uma das decisões mais importantes da minha vida: te pedir em namoro.

        Na verdade, essa decisão já estava tomada desde o começo do mês. Eu sabia que queria fazer isso no dia 12 de outubro, o dia de Nossa Senhora Aparecida. Para mim fazia muito sentido que um momento tão importante acontecesse justamente dentro da igreja, diante de Deus.

        Mesmo sendo algo que eu queria muito, eu também sabia que não podia fazer de qualquer jeito. Eu queria que fosse um momento especial para você, algo que marcasse de verdade o começo da nossa história.

        Então comecei a planejar tudo em segredo.

        Eu conversei com nossa amiga em comum, a mesma que tinha nos apresentado, e também com sua irmã. Nós criamos até um grupo para organizar a surpresa, combinando cada detalhe do que iria acontecer naquele dia.

        Nunca fui muito bom preparando surpresas, mas dessa vez eu realmente queria me dedicar. Eu sentia, lá no fundo, que você não era apenas alguém especial… eu tinha a sensação de que você era a pessoa com quem eu queria passar o resto da minha vida. Talvez fosse emoção, talvez fosse intuição, mas era um sentimento muito forte dentro de mim.

        Uma das primeiras coisas que eu decidi foi que o pedido aconteceria no Santíssimo da igreja. Eu sabia que aquilo tinha um significado muito grande para você, e justamente por isso queria que aquele momento fosse vivido ali.

        Também comecei a pensar no buquê que iria te entregar.

        Minha ideia inicial era comprar tulipas, porque eu achava que combinava muito com você. Infelizmente eu não consegui encontrar tulipas na floricultura. No final das contas acabei escolhendo um buquê de rosas, e no meio dele coloquei um girassol.

        O girassol tem um significado muito especial para mim, porque sempre foi minha flor favorita. Então de certa forma aquele buquê tinha um pedacinho de mim ali também.

        Outra coisa que eu fiz questão de escolher pessoalmente foram as alianças.

        Eu tinha visto um modelo de prata que achei muito bonito. Algo simples, mas elegante e cheio de significado.

        O buquê e as alianças acabaram sendo as coisas mais caras. Na verdade, custaram mais do que um salário inteiro meu. Eu tive que me esforçar bastante para conseguir pagar tudo, mas sinceramente… eu faria aquilo mil vezes de novo.

        Porque naquele momento eu sentia que tudo aquilo valia a pena.

        Durante aqueles dias antes do pedido eu também tive a ideia de escrever algumas cartas. Eu comecei escrevendo três. Depois decidi que continuaria escrevendo outras ao longo do tempo, para registrar nossa história.

        Eu estava extremamente nervoso durante todos aqueles dias.

        No fundo eu sabia que você provavelmente iria aceitar. Eu percebia que você também estava ansiosa e feliz com a ideia de estarmos juntos. Mas mesmo assim eu queria que tudo fosse o mais perfeito possível.

        Enquanto eu organizava o pedido, no grupo também decidimos preparar mais uma surpresa.

        Combinamos que outra irmã sua iria arrumar seu quarto enquanto nós estivéssemos na igreja. A ideia era decorar tudo com balões e pétalas, criando um clima ainda mais especial para quando voltássemos para casa depois da missa.

        E então finalmente chegou o dia 12 de outubro.

        Naquela manhã você chegou primeiro na igreja, como já estava combinado com sua irmã. Eu esperei alguns minutos e cheguei dois minutos depois.

        Sua irmã te levou até o Santíssimo.

        Eu entrei logo em seguida.

        Quando cheguei lá dentro, você estava ajoelhada rezando.

        Eu fiquei parado por cerca de um minuto e meio, esperando você terminar e se levantar. Foi um dos minutos mais longos da minha vida. Meu coração estava batendo tão forte que parecia que todo mundo podia ouvir.

        Quando você finalmente se levantou e olhou para trás, você me viu ali.

        Eu estava segurando o buquê.

        Caminhei até você e entreguei as flores. Logo depois me ajoelhei.

        Naquele momento eu fiz o pedido.

        Foi um momento que eu nunca vou esquecer.

        Você ficou extremamente feliz. Eu consegui ver isso no seu rosto imediatamente.

        Quando você disse sim, parecia que tudo ao nosso redor tinha ficado mais leve.

        Nós colocamos as alianças, nos abraçamos e ficamos ali por alguns segundos simplesmente vivendo aquele momento.

        Durante a missa ficamos bem juntinhos. Foi uma missa muito especial para mim, porque ali eu sentia que aquele relacionamento estava sendo colocado nas mãos de Deus desde o começo.

        Depois da missa voltamos para a sua casa.

        Quando entramos no seu quarto, você encontrou a surpresa que sua irmã tinha preparado.

        A cama estava cheia de pétalas formando um coração, e havia vários balões em formato de coração espalhados pelo quarto.

        Você ficou muito feliz quando viu tudo aquilo. Disse que tinha amado a surpresa.

        Ali naquele momento nós nos beijamos novamente, e eu lembro de pensar o quanto aquele dia estava sendo perfeito.

        Mas o dia ainda tinha mais coisas importantes guardadas.

        Depois disso eu conversei com seus pais. Era algo que eu queria muito fazer, porque eu queria que nosso namoro fosse algo respeitoso e sério.

        Felizmente eles aceitaram muito bem a ideia do nosso relacionamento.

        Depois disso passamos o resto do dia na casa da sua avó.

        Foi um dia cheio de momentos simples, mas muito especiais. Conversamos bastante, rimos, ficamos juntos e aproveitamos cada instante daquele começo.

        Olhando para trás agora, eu percebo que outubro foi o mês em que nossa história realmente começou de verdade.

        Foi o mês do pedido de namoro, das alianças, das primeiras promessas e do início oficial de algo que, no meu coração, eu sempre senti que seria muito grande.

        E, desde aquele dia no Santíssimo, eu sabia que estava começando um capítulo muito importante da minha vida.

        Ao seu lado.`,

    nov: `Novembro foi um mês mais tranquilo em relação a grandes acontecimentos, mas ainda assim muito especial para nós. Foi durante esse mês que completamos nosso primeiro mês de namoro, algo que, para mim, teve um significado enorme.

        Pode parecer pouco tempo olhando de fora, mas para nós representava o primeiro marco real da nossa história como casal. Era a confirmação de que aquilo que começou com uma conversa no Instagram, um encontro cheio de nervosismo e um pedido no Santíssimo estava agora se transformando em algo cada vez mais sólido.

        Para comemorar esse primeiro mês juntos, nós decidimos trocar presentes um com o outro. Não era sobre algo caro ou grandioso, mas sim sobre o significado por trás daquele momento. Era uma forma de demonstrar carinho e lembrar que cada pequeno passo da nossa história merecia ser celebrado.

        Nesse dia eu também te entreguei uma rosa, como um símbolo simples, mas cheio de intenção. Para mim aquela rosa representava cuidado, carinho e a alegria de estar vivendo aquele primeiro mês ao seu lado.

        Em outro momento daquele mesmo mês eu também escrevi um poema para você. Foi algo que surgiu da vontade de colocar em palavras tudo aquilo que eu estava sentindo. Nem sempre é fácil explicar sentimentos tão grandes, mas eu tentei fazer isso da melhor forma que consegui.

        E ver o quanto você gostou daquele poema foi algo que me marcou muito. Sua reação mostrou que cada palavra realmente tinha chegado até você.

        Talvez novembro não tenha sido um mês cheio de grandes eventos ou surpresas gigantes, mas ele teve algo muito importante: tempo juntos.

        Foi um período em que continuamos nos conhecendo melhor, conversando mais, rindo juntos e construindo, dia após dia, a base do que estava se tornando o nosso relacionamento.

        E olhando para trás agora, eu percebo que esses meses mais tranquilos também são extremamente importantes. Porque são justamente nesses momentos simples que a gente aprende a apreciar a presença do outro.

        Novembro acabou sendo exatamente isso: um mês de carinho, de pequenos gestos e da alegria de perceber que estávamos começando a construir algo verdadeiro juntos.`,

    dez: `Dezembro foi um mês muito especial para nós, principalmente porque é uma época do ano que você ama muito. O Natal sempre foi algo importante para você, e eu conseguia perceber o quanto você estava animada com a chegada dessa data.

        Logo no começo do mês nós já começamos a pensar nos presentes de Natal um para o outro. Eu sempre digo que não sou a pessoa mais criativa do mundo quando se trata dessas coisas, então tentei escolher algo que eu sabia que você realmente gostava.

        Acabei decidindo te dar um Funko Pop da Kuromi, personagem do universo da Hello Kitty que você ama tanto. Além disso, também comprei um ursinho que vinha com uma corrente muito bonita dentro, que seria uma surpresa extra. Infelizmente esse presente acabou não chegando a tempo, na verdade, acho que eu até levei um pequeno golpe naquela compra, mas mesmo assim fiquei muito feliz de ver o quanto você gostou do Funko Pop.

        Você, por outro lado, estava cheia de ideias de presente. Diferente de mim, você é uma pessoa extremamente criativa e pensou em várias possibilidades. No final, decidiu me dar três presentes diferentes, o que já mostra muito do seu jeito carinhoso.

        E a melhor parte é que você não conseguiu esperar até o Natal para me entregar tudo.

        O primeiro presente foi uma camisa do meu cantor favorito, o Jotapê MC, das batalhas de rima. Quando você me deu aquela camisa eu fiquei muito feliz, porque mostrava o quanto você presta atenção nas coisas que eu gosto.

        Além disso, você também me deu um Creeper do Minecraft, algo que eu achei muito legal, e um presente que foi ainda mais especial para mim: um colar com um pingente com os seus olhos gravados nele. Foi um presente extremamente criativo e cheio de significado, algo que realmente me marcou.

        Apesar de não termos passado a véspera de Natal juntos, o próprio dia de Natal também foi muito especial. Eu te levei para conhecer a minha família por parte de pai, e fomos todos juntos para um almoço. Foi um momento muito bom, cheio de conversas, risadas e aquele clima familiar que o Natal costuma trazer.

        Depois do almoço nós voltamos para a minha casa e ficamos assistindo filme juntos no meu quarto, aproveitando o resto do dia de uma forma tranquila e aconchegante.

        Mas dezembro ainda guardava outro momento muito importante para nós: o Ano Novo.

        Na virada do ano você veio para minha casa e passamos o réveillon junto com a minha família. Foi uma festinha simples, mas muito divertida. Conversamos, rimos bastante e aproveitamos cada momento daquela noite.

        Quando chegou a hora da virada, aconteceu algo que eu acho que nunca vou esquecer. Nós passamos o momento exato da virada do ano nos beijando.

        E logo depois veio aquela brincadeira que ficou marcada para mim: poder dizer que eu já estava te beijando desde o ano passado.

        Foi um momento simples, mas ao mesmo tempo muito simbólico. Porque ali não estávamos apenas começando um novo ano… estávamos começando mais um capítulo da nossa história juntos.`,

    jan: `Janeiro começou com um momento muito especial para mim: o meu aniversário, no dia 8. Já fazia algum tempo que nós dois estávamos planejando como iríamos comemorar. A ideia era fazer uma pequena festa aqui em casa, chamando alguns dos meus amigos mais próximos para passar o dia juntos.

        Eu já tinha decidido que a comida seria algo que eu mesmo faria: minha famosa pizza. Alguns dos meus amigos já tinham provado antes e sempre falavam que eu fazia uma pizza muito boa, então parecia a escolha perfeita para a ocasião. A ideia era simples: pizzas, alguns jogos, muita conversa e um dia inteiro de diversão.

        Só que havia um pequeno problema: meu aniversário caiu em uma quinta-feira, e muitos dos meus amigos tinham compromissos durante a semana. Então decidimos adiar a comemoração para sábado, dia 10, quando todos poderiam vir com mais tranquilidade.

        Mesmo assim, minha namorada não deixou meu aniversário passar em branco.

        Ela tinha me dito que não conseguiria vir me ver no dia, o que sinceramente me deixou um pouco triste. Eu até entendia que às vezes as coisas não dão certo, mas mesmo assim fiquei um pouco desanimado achando que passaria o dia sem vê-la.

        O que eu não sabia era que aquilo tudo fazia parte de uma surpresa.

        Meu irmão me chamou para ir ao shopping com ele, dizendo que queria comprar um celular novo e que depois me pagaria um milkshake. Nós ficamos lá por quase três horas, andando pelo shopping e conversando, até finalmente voltarmos para casa.

        Quando eu cheguei em casa e entrei no meu quarto… aconteceu algo que eu nunca vou esquecer.

        Assim como naquela vez depois do retiro da igreja, meu quarto estava todo decorado novamente. E no meio daquela surpresa estava ela, segurando um bolo com a vela acesa, pronta para cantar parabéns comigo.

        Foi um momento extremamente especial.

        Porque mesmo sendo meu aniversário e eu entendendo que talvez as pessoas não pudessem estar comigo naquele dia, eu realmente tinha ficado um pouco triste achando que nem ela estaria ali. E de repente tudo mudou.

        Quando eu vi aquela surpresa, meu dia simplesmente melhorou mais de um milhão de vezes.

        Dois dias depois chegou o momento da festa que tínhamos planejado. No sábado, meus amigos vieram aqui para casa e passamos um dia inteiro muito divertido.

        Foi uma comemoração bem agitada. Um dos meus amigos trouxe o Nintendo Switch dele, e nós passamos um bom tempo jogando Switch Sports, o que rendeu muitas risadas. Também jogamos um jogo chamado “Decisões de Merda”, que é um daqueles jogos que sempre acabam gerando discussões engraçadas e momentos inesperados.

        Claro que também teve a parte mais importante: as pizzas. Eu preparei tudo e fiz várias para o pessoal, e para minha felicidade todo mundo gostou bastante.

        A festa acabou durando praticamente o dia inteiro, entre jogos, conversas, risadas e aquele clima de amizade que torna tudo ainda mais especial.

        Depois que todos foram embora, ela ainda ficou aqui comigo por mais um tempo. E depois de um dia inteiro cheio de energia e movimento, nós simplesmente ficamos deitados juntos, descansando e aproveitando aquele momento de tranquilidade.

        Foi a forma perfeita de terminar um dia tão especial.`,

    fev: `Fevereiro foi um mês mais tranquilo para nós. Não teve tantas grandes surpresas ou eventos enormes como em outros momentos da nossa história, mas foi um daqueles períodos cheios de pequenos momentos bons, que mostram como estar junto já era algo natural para nós.

        Nessa época nós já estávamos juntos há algum tempo e já tínhamos criado vários hábitos simples que acabaram se tornando parte da nossa rotina. Um deles era ir ao parque juntos. Nós já tínhamos ido algumas vezes antes, mas sempre era especial: caminhar, conversar, rir de coisas simples e aproveitar a companhia um do outro.

        Foi em um desses dias no parque que tiramos uma foto juntos. Naquele momento parecia apenas mais um registro bonito de um dia comum, mas depois eu descobri que aquela foto ia se transformar em algo muito maior.

        Algum tempo depois você me entregou um presente que, sinceramente, eu nunca vou esquecer.

        Você pegou aquela foto e recriou ela inteira desenhando à mão. Cada detalhe, cada traço, cada expressão. Você fez tudo usando giz, e o resultado ficou simplesmente incrível.

        Eu sempre soube que você desenhava bem, mas quando vi aquele desenho pronto eu fiquei realmente impressionado. Não era apenas um desenho bonito, dava para ver claramente o cuidado, o tempo e o carinho que você colocou em cada parte daquilo.

        Foi um presente extremamente especial.

        De verdade, parecia uma obra de arte.

        E para ser sincero, naquele momento eu senti que qualquer coisa que eu pudesse te dar dificilmente chegaria perto do nível de dedicação que você colocou naquele presente.

        Por alguns motivos eu acabei nem chegando a entregar o presente que eu tinha pensado para você naquele mês. Mas, mesmo que eu tivesse entregado, eu sei que não chegaria nem perto do significado daquele desenho.

        Foi justamente ali que surgiu uma ideia na minha cabeça.

        Eu comecei a pensar que precisava fazer algo tão especial quanto aquilo que você tinha feito por mim.

        Só que existe um pequeno problema: eu definitivamente não tenho talento nenhum para desenhar. Então eu comecei a pensar em outra coisa… algo que fosse realmente meu, algo que fosse a minha forma de criar arte.

        E foi então que eu tive a ideia.

        Se você faz arte com desenhos…
        eu faço arte com código.

        Foi ali que nasceu a ideia de criar este site.

        Um lugar onde eu pudesse contar a nossa história, reunir nossas memórias e transformar tudo isso em algo que também fosse único e especial. Algo feito com tempo, dedicação e carinho, exatamente como o desenho que você fez para mim.

        No fim das contas, fevereiro acabou sendo o mês em que nasceu a ideia deste projeto inteiro.

        E, de certa forma, tudo isso começou com um simples dia no parque e uma foto que virou arte nas suas mãos.`,

    mar: `Em breve`

}



/* ---------------- EFEITO DIGITAÇÃO ---------------- */

let typingTimeout

function typeWriter(texto) {

    clearTimeout(typingTimeout)

    text.innerHTML = ""

    let i = 0

    function typing() {

        if (i < texto.length) {

            const char = texto.charAt(i)

            if (char === "\n") {
                text.innerHTML += "<br>"
            } else {
                text.innerHTML += char
            }

            i++

            typingTimeout = setTimeout(typing, 20)

        }

    }

    typing()

}



/* ---------------- CORAÇÕES FLUTUANDO ---------------- */

function createHearts() {

    for (let i = 0; i < 6; i++) {

        const heart = document.createElement("div")

        heart.classList.add("floating-heart")

        heart.innerHTML = "❤"

        heart.style.left = Math.random() * window.innerWidth + "px"
        heart.style.top = window.innerHeight / 2 + "px"

        document.body.appendChild(heart)

        setTimeout(() => {
            heart.remove()
        }, 2000)

    }

}



/* ---------------- CLIQUE NOS MESES ---------------- */

months.forEach(button => {

    button.addEventListener("click", () => {

        clearTimeout(typingTimeout)

        months.forEach(btn => btn.classList.remove("active"))

        button.classList.add("active")

        const month = button.dataset.month

        typeWriter(stories[month])

        createHearts()

    })

})



/* ---------------- HEADER QUE ENCOLHE ---------------- */

const header = document.querySelector("header")

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {
        header.classList.add("scrolled")
    } else {
        header.classList.remove("scrolled")
    }

})

typeWriter(stories.set)


/* -------- CLONES PARA LOOP -------- */

const slides = document.querySelectorAll(".slide")
const next = document.querySelector(".next")
const prev = document.querySelector(".prev")

let index = 0

function showSlide(i) {

    slides[i].scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest"
    })

    slides.forEach(s => s.classList.remove("active"))
    slides[i].classList.add("active")
}

/* apenas define o slide ativo, sem scroll */

slides[index].classList.add("active")

next.addEventListener("click", () => {

    index++

    if (index >= slides.length) {
        index = 0
    }

    showSlide(index)

})

prev.addEventListener("click", () => {

    index--

    if (index < 0) {
        index = slides.length - 1
    }

    showSlide(index)

})



