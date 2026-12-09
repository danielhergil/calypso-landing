import React from 'react';
import Guide, { B, Bullets, H2, P, Steps } from './Guide';
import { useLang } from '../lang';

// Guía para «emitir un partido de baloncesto con marcador desde el móvil». Los pasos de Calypso siguen
// docs/FASE4_DEPORTE_PRIMERO.md §11-13 en calypso-rootencoder: +1/+2/+3, faltas de equipo por cuarto,
// 1Q-4Q y crono en cuenta atrás desde 10:00 (configurable con pulsación larga; ↺ vuelve al inicio).

const BasketballGuideEn = () => (
  <Guide
    title="How to live stream a basketball game from your phone, with a scoreboard"
    intro={
      <>
        One phone is enough to put your team&rsquo;s game on YouTube, Facebook or Twitch with the score, the
        quarter, the team fouls and the game clock on screen. This guide covers what you need, where to put the
        phone and how to keep the scoreboard up to date with Calypso while the game is on.
      </>
    }
    campaign="guide-basketball"
  >
    <H2>What you need</H2>
    <Bullets
      items={[
        <>
          <B>A phone</B> and <B>a tripod or a clamp</B> for the stand railing.
        </>,
        <>
          <B>A power bank.</B> Four quarters plus breaks is a long time to stream on one battery.
        </>,
        <>
          <B>A good upload connection</B> in the gym. Sports halls are often bad for mobile signal: run a speed test
          from the spot where you will film, and ask the club for the Wi-Fi if it is better.
        </>,
        <>
          <B>A channel to stream to.</B> On YouTube, live streaming has to be switched on once and can take up to 24
          hours to activate, so do it a day before. Streaming with a stream key, as Calypso does, doesn&rsquo;t need
          the 50 subscribers that YouTube&rsquo;s own app asks for.
        </>,
      ]}
    />

    <H2>Where to put the phone</H2>
    <Bullets
      items={[
        'At the halfway line and as high as you can, from the stands or a balcony, on the side opposite the benches so players don’t block the view.',
        'In landscape, framing about two thirds of the court, and follow the play from basket to basket by panning.',
        'Don’t zoom in much: gyms are darker than they look, and digital zoom makes the picture noisy.',
      ]}
    />

    <H2>Set up the stream in Calypso</H2>
    <Steps
      items={[
        <>
          Install Calypso and tell it <B>where you stream</B>: YouTube, Facebook, Twitch or any RTMP server. Paste
          the stream key once and Calypso keeps it. With Pro, YouTube connects with one tap and no key.
        </>,
        <>
          Add the two <B>teams</B> with their badges and players. You only do it once per team.
        </>,
        <>
          Open <B>Overlay settings</B> and choose <B>Basketball</B> as the sport. The scoreboard gets room for
          three-digit scores, the quarter and the team fouls.
        </>,
        <>
          Pick the home and away teams and a <B>style</B> for the scoreboard. You can show the starting five before
          the tip-off.
        </>,
        <>
          Set the <B>game clock</B>: it counts down from 10:00 by default (FIBA quarters). For 8-minute quarters or
          any other length, press and hold the clock and set the time.
        </>,
        'Go live a few minutes before the tip-off and check on another phone that the stream looks and sounds right.',
      ]}
    />

    <H2>During the game</H2>
    <Bullets
      items={[
        <>
          <B>Points:</B> each team has <B>+</B>, <B>+2</B> and <B>+3</B> for free throws, baskets and
          three-pointers, and <B>−</B> to fix a mistake.
        </>,
        <>
          <B>Team fouls:</B> <B>F1</B> and <B>F2</B>, with + and −. They show on the scoreboard and go back to zero
          every quarter.
        </>,
        <>
          <B>The clock:</B> a tap starts or stops it, so you can follow the referee&rsquo;s whistle. It stops by
          itself at 00:00, and <B>↺</B> puts it back to the start of the quarter.
        </>,
        <>
          <B>Quarters:</B> the quarter button goes 1Q, 2Q, 3Q, 4Q. Each change resets the clock and the team fouls.
        </>,
        <>
          <B>Replays (Pro):</B> save a great play and show it again during a time-out.
        </>,
      ]}
    />
    <P>
      The scoreboard doesn&rsquo;t include a shot clock or the time-outs left. Keep it simple: score, fouls,
      quarter and game clock are what viewers look for.
    </P>

    <H2>Before every game</H2>
    <Bullets
      items={[
        'Do a short test stream from the gym, with the same phone and connection.',
        'Charge the phone and the power bank, and turn on Do Not Disturb so calls don’t interrupt the stream.',
        'Check that both teams are set up, that you picked Basketball and that the clock starts at the right time.',
        'If the upload in the gym is weak, lower the quality of your stream profile to 720p: a smooth stream is better than a sharp one that stutters.',
      ]}
    />

    <H2>What it costs</H2>
    <P>
      Calypso is free to install and streaming is free, with no ads. Free streams carry a small Calypso mark in a
      corner. Pro removes it and adds replays and one-tap YouTube for 5,99 € a month or 49,99 € a year.
    </P>
  </Guide>
);

const BasketballGuideEs = () => (
  <Guide
    title="Cómo retransmitir un partido de baloncesto desde el móvil, con marcador"
    intro={
      <>
        Un solo móvil basta para poner el partido de tu equipo en YouTube, Facebook o Twitch con el marcador, el
        cuarto, las faltas de equipo y el reloj del partido en pantalla. Esta guía explica qué necesitas, dónde
        colocar el móvil y cómo mantener el marcador al día con Calypso mientras se juega.
      </>
    }
    campaign="guide-basketball"
  >
    <H2>Qué necesitas</H2>
    <Bullets
      items={[
        <>
          <B>Un móvil</B> y <B>un trípode o una pinza</B> para la barandilla de la grada.
        </>,
        <>
          <B>Una batería externa.</B> Cuatro cuartos más los descansos son mucho tiempo para emitir con una sola
          batería.
        </>,
        <>
          <B>Una buena conexión de subida</B> en el pabellón. Los pabellones suelen tener mala cobertura móvil: haz
          una prueba de velocidad desde el sitio donde vayas a grabar, y pide el wifi al club si va mejor.
        </>,
        <>
          <B>Un canal donde emitir.</B> En YouTube, hay que activar los directos una vez y puede tardar hasta 24
          horas, así que hazlo un día antes. Emitir con una clave de emisión, como hace Calypso, no necesita los 50
          suscriptores que pide la app de YouTube.
        </>,
      ]}
    />

    <H2>Dónde poner el móvil</H2>
    <Bullets
      items={[
        'En la línea de medio campo y lo más alto que puedas, desde la grada o un balcón, en el lado contrario a los banquillos para que los jugadores no tapen la vista.',
        'En horizontal, encuadrando unos dos tercios de la pista, y sigue el juego de canasta a canasta girando el móvil.',
        'No hagas mucho zoom: los pabellones son más oscuros de lo que parecen y el zoom digital llena la imagen de ruido.',
      ]}
    />

    <H2>Prepara la emisión en Calypso</H2>
    <Steps
      items={[
        <>
          Instala Calypso e indícale <B>dónde emites</B>: YouTube, Facebook, Twitch o cualquier servidor RTMP. Pega
          la clave de emisión una vez y Calypso la guarda. Con Pro, YouTube se conecta con un toque y sin clave.
        </>,
        <>
          Añade los dos <B>equipos</B> con sus escudos y jugadores. Solo lo haces una vez por equipo.
        </>,
        <>
          Abre <B>Ajustes de overlays</B> y elige <B>Baloncesto</B> como deporte. El marcador gana sitio para
          puntuaciones de tres cifras, el cuarto y las faltas de equipo.
        </>,
        <>
          Elige el equipo local y el visitante y un <B>estilo</B> para el marcador. Puedes enseñar el quinteto
          inicial antes del salto inicial.
        </>,
        <>
          Ajusta el <B>reloj del partido</B>: cuenta atrás desde 10:00 por defecto (cuartos FIBA). Para cuartos de 8
          minutos o cualquier otra duración, mantén pulsado el reloj y pon el tiempo.
        </>,
        'Sal en directo unos minutos antes del salto inicial y comprueba en otro móvil que la emisión se ve y se oye bien.',
      ]}
    />

    <H2>Durante el partido</H2>
    <Bullets
      items={[
        <>
          <B>Puntos:</B> cada equipo tiene <B>+</B>, <B>+2</B> y <B>+3</B> para tiros libres, canastas y triples, y{' '}
          <B>−</B> para corregir un error.
        </>,
        <>
          <B>Faltas de equipo:</B> <B>F1</B> y <B>F2</B>, con + y −. Se ven en el marcador y vuelven a cero en cada
          cuarto.
        </>,
        <>
          <B>El reloj:</B> un toque lo arranca o lo para, así que puedes seguir el silbato del árbitro. Se detiene
          solo en 00:00, y <B>↺</B> lo devuelve al inicio del cuarto.
        </>,
        <>
          <B>Cuartos:</B> el botón de cuarto va 1Q, 2Q, 3Q, 4Q. Cada cambio reinicia el reloj y las faltas de equipo.
        </>,
        <>
          <B>Repeticiones (Pro):</B> guarda una gran jugada y vuelve a enseñarla durante un tiempo muerto.
        </>,
      ]}
    />
    <P>
      El marcador no incluye reloj de posesión ni los tiempos muertos que quedan. Mantenlo sencillo: marcador,
      faltas, cuarto y reloj del partido es lo que busca el espectador.
    </P>

    <H2>Antes de cada partido</H2>
    <Bullets
      items={[
        'Haz una emisión de prueba corta desde el pabellón, con el mismo móvil y la misma conexión.',
        'Carga el móvil y la batería externa, y activa No molestar para que las llamadas no interrumpan la emisión.',
        'Comprueba que los dos equipos están configurados, que elegiste Baloncesto y que el reloj arranca con el tiempo correcto.',
        'Si la subida en el pabellón es floja, baja la calidad de tu perfil de emisión a 720p: una emisión fluida es mejor que una nítida que se corta.',
      ]}
    />

    <H2>Cuánto cuesta</H2>
    <P>
      Calypso es gratis de instalar y emitir es gratis, sin anuncios. Las emisiones gratuitas llevan una pequeña
      marca de Calypso en una esquina. Pro la quita y añade repeticiones y YouTube con un toque por 5,99 € al mes o
      49,99 € al año.
    </P>
  </Guide>
);

const BasketballGuide = () => (useLang() === 'es' ? <BasketballGuideEs /> : <BasketballGuideEn />);

export default BasketballGuide;
