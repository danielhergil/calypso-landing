import React from 'react';
import Guide, { B, Bullets, H2, P, Steps } from './Guide';
import { useLang } from '../lang';

// Guía para «emitir un partido de fútbol con marcador desde el móvil». Los pasos de Calypso siguen
// docs/FASE4_DEPORTE_PRIMERO.md (marcador de fútbol, crono y partes) en calypso-rootencoder.
// Requisitos de YouTube: ayuda de YouTube y guías públicas, consultadas el 20-oct-2026.

const FootballGuideEn = () => (
  <Guide
    title="How to live stream a football match from your phone, with a scoreboard"
    intro={
      <>
        One phone is enough to put your team&rsquo;s match on YouTube, Facebook or Twitch with the score and
        the clock on screen, the way TV does it. This guide covers what you need, where to put the phone and how to
        run the scoreboard during the match with Calypso.
      </>
    }
    campaign="guide-football"
  >
    <H2>What you need</H2>
    <Bullets
      items={[
        <>
          <B>A phone</B> with a good camera. It doesn&rsquo;t have to be new: what matters more is a steady
          shot and a stable connection.
        </>,
        <>
          <B>A tripod or a clamp</B> to hold it still and as high as you can. A football pitch is wide, and a high
          angle shows the shape of the game.
        </>,
        <>
          <B>A power bank.</B> Streaming a full match drains the battery fast, and the phone also heats up.
        </>,
        <>
          <B>A good upload connection</B> at the pitch, from mobile data or Wi-Fi. Run a speed test where you will
          film, not at home: upload is what counts, not download.
        </>,
        <>
          <B>A channel to stream to.</B> On YouTube, live streaming has to be switched on once and can take up to 24
          hours to activate, so do it a day before. Streaming from a phone with YouTube&rsquo;s own app needs 50
          subscribers; streaming with a stream key, as Calypso does, does not.
        </>,
      ]}
    />

    <H2>Where to put the phone</H2>
    <Bullets
      items={[
        'At the halfway line, as high as possible: a stand, a balcony, or a tall tripod behind the fence.',
        'In landscape, framing about half of the pitch, and follow the ball by panning rather than zooming in and out.',
        'With the sun behind you, not in front of the lens, especially in afternoon matches.',
        'Away from the crowd if you can: people standing up in front of the phone are the most common problem.',
      ]}
    />

    <H2>Set up the stream in Calypso</H2>
    <Steps
      items={[
        <>
          Install Calypso and tell it <B>where you stream</B>: YouTube, Facebook, Twitch or any RTMP server. Paste
          the stream key from your platform once and Calypso keeps it. With Pro, YouTube connects with one tap and
          no key.
        </>,
        <>
          Add the two <B>teams</B> with their badges and players. You only do it once per team, and it is what fills
          the scoreboard and the lineup.
        </>,
        <>
          Open <B>Overlay settings</B> and choose <B>Football</B> as the sport. For indoor five-a-side, choose{' '}
          <B>Futsal</B>, which also counts the accumulated fouls.
        </>,
        <>
          Pick the home and away teams and a <B>style</B> for the scoreboard. You can show the starting lineup
          before kick-off.
        </>,
        <>
          Go live a few minutes before kick-off, so you can check on another phone that the stream looks and sounds
          right.
        </>,
      ]}
    />

    <H2>During the match</H2>
    <Bullets
      items={[
        <>
          <B>Goals:</B> one button per team on the camera screen. The scoreboard updates on the stream at once,
          without leaving the camera.
        </>,
        <>
          <B>The clock:</B> it runs inside the scoreboard. A tap starts or pauses it, and <B>↺</B> sets it back to
          zero. A long press lets you set a countdown instead, for tournaments with shorter halves.
        </>,
        <>
          <B>Halves:</B> switch to the second half with its button; the clock goes back to zero, ready for the restart.
        </>,
        <>
          <B>Replays (Pro):</B> save a goal or a good play and show it again on the stream.
        </>,
      ]}
    />

    <H2>Before every match</H2>
    <Bullets
      items={[
        'Do a short test stream the day before, with the same phone and connection type.',
        'Charge the phone and the power bank, and turn on Do Not Disturb so calls don’t interrupt the stream.',
        'Check that both teams are set up, with their badges, and that you picked Football.',
        'If the upload at the pitch is weak, lower the quality of your stream profile to 720p: a smooth stream is better than a sharp one that stutters.',
      ]}
    />

    <H2>What it costs</H2>
    <P>
      Calypso is free to install and streaming is free, with no ads. Free streams carry a small Calypso mark in a
      corner. Pro removes it and adds replays and one-tap YouTube for 5,99 € a month or 49,99 € a year.
    </P>
  </Guide>
);

const FootballGuideEs = () => (
  <Guide
    title="Cómo retransmitir un partido de fútbol desde el móvil, con marcador"
    intro={
      <>
        Un solo móvil basta para poner el partido de tu equipo en YouTube, Facebook o Twitch con el marcador y el
        reloj en pantalla, como en la tele. Esta guía explica qué necesitas, dónde colocar el móvil y cómo llevar el
        marcador durante el partido con Calypso.
      </>
    }
    campaign="guide-football"
  >
    <H2>Qué necesitas</H2>
    <Bullets
      items={[
        <>
          <B>Un móvil</B> con buena cámara. No hace falta que sea nuevo: importa más un plano estable y una conexión
          estable.
        </>,
        <>
          <B>Un trípode o una pinza</B> para sujetarlo quieto y lo más alto posible. Un campo de fútbol es ancho, y
          un ángulo alto enseña la forma del juego.
        </>,
        <>
          <B>Una batería externa.</B> Retransmitir un partido entero gasta mucha batería, y además el móvil se
          calienta.
        </>,
        <>
          <B>Una buena conexión de subida</B> en el campo, con datos móviles o wifi. Haz una prueba de velocidad
          donde vayas a grabar, no en casa: lo que cuenta es la subida, no la bajada.
        </>,
        <>
          <B>Un canal donde emitir.</B> En YouTube, hay que activar los directos una vez y puede tardar hasta 24
          horas, así que hazlo un día antes. Emitir desde el móvil con la app de YouTube exige 50 suscriptores;
          emitir con una clave de emisión, como hace Calypso, no.
        </>,
      ]}
    />

    <H2>Dónde poner el móvil</H2>
    <Bullets
      items={[
        'En la línea de medio campo, lo más alto posible: una grada, un balcón o un trípode alto detrás de la valla.',
        'En horizontal, encuadrando más o menos la mitad del campo, y sigue el balón girando el móvil en lugar de hacer zoom adelante y atrás.',
        'Con el sol a tu espalda, no delante del objetivo, sobre todo en partidos de tarde.',
        'Lejos del público si puedes: la gente que se pone de pie delante del móvil es el problema más habitual.',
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
          Añade los dos <B>equipos</B> con sus escudos y jugadores. Solo lo haces una vez por equipo, y es lo que
          rellena el marcador y la alineación.
        </>,
        <>
          Abre <B>Ajustes de overlays</B> y elige <B>Fútbol</B> como deporte. Para fútbol sala, elige{' '}
          <B>Futsal</B>, que además cuenta las faltas acumuladas.
        </>,
        <>
          Elige el equipo local y el visitante y un <B>estilo</B> para el marcador. Puedes enseñar la alineación
          inicial antes del saque inicial.
        </>,
        <>
          Sal en directo unos minutos antes del saque inicial, para comprobar en otro móvil que la emisión se ve y se
          oye bien.
        </>,
      ]}
    />

    <H2>Durante el partido</H2>
    <Bullets
      items={[
        <>
          <B>Goles:</B> un botón por equipo en la pantalla de cámara. El marcador se actualiza en la emisión al
          instante, sin salir de la cámara.
        </>,
        <>
          <B>El reloj:</B> corre dentro del marcador. Un toque lo arranca o lo pausa, y <B>↺</B> lo devuelve a cero.
          Con una pulsación larga puedes poner una cuenta atrás, para torneos con partes más cortas.
        </>,
        <>
          <B>Partes:</B> pasa a la segunda parte con su botón; el reloj vuelve a cero, listo para la reanudación.
        </>,
        <>
          <B>Repeticiones (Pro):</B> guarda un gol o una buena jugada y vuelve a enseñarla en la emisión.
        </>,
      ]}
    />

    <H2>Antes de cada partido</H2>
    <Bullets
      items={[
        'Haz una emisión de prueba corta el día antes, con el mismo móvil y el mismo tipo de conexión.',
        'Carga el móvil y la batería externa, y activa No molestar para que las llamadas no interrumpan la emisión.',
        'Comprueba que los dos equipos están configurados, con sus escudos, y que elegiste Fútbol.',
        'Si la subida en el campo es floja, baja la calidad de tu perfil de emisión a 720p: una emisión fluida es mejor que una nítida que se corta.',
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

const FootballGuide = () => (useLang() === 'es' ? <FootballGuideEs /> : <FootballGuideEn />);

export default FootballGuide;
