import React from 'react';
import Guide, { A, B, Bullets, H2, P, Steps } from './Guide';
import { useLang } from '../lang';
import { href } from '../routes';

// Guía para quien busca «PRISM scoreboard». Pasos de PRISM sacados de su guía oficial
// (guide.prismlive.com, «Using overlays.uno scoreboard»), consultada el 20-oct-2026.
const CHECKED = { en: 'October 2026', es: 'octubre de 2026' };

const PrismScoreboardEn = () => (
  <Guide
    title="How to add a live scoreboard to PRISM Live Studio"
    intro={
      <>
        PRISM doesn&rsquo;t have a scoreboard of its own. On the phone app you add one through <B>overlays.uno</B>,
        a partner service, or through a web widget from another scoreboard site. Here is how to do it, step by step,
        and a simpler option if what you stream is a match.
      </>
    }
    campaign="guide-prism-scoreboard"
    footnote={`PRISM steps and prices come from the official PRISM guide (guide.prismlive.com), checked in ${CHECKED.en}. Menus and prices can change. PRISM Live Studio is a trademark of NAVER Corp. and overlays.uno of its owner; Calypso is not affiliated with either.`}
  >
    <H2>Option 1: overlays.uno inside PRISM</H2>
    <P>You need PRISM 5.3.0 or later on Android (3.12.0 on iOS) and an overlays.uno account.</P>
    <Steps
      items={[
        <>
          Create an account at <B>overlays.uno</B>.
        </>,
        <>
          In PRISM, open <B>My Studio</B>, go to the widget list and pick <B>Scoreboard via overlays.uno</B>.
        </>,
        'Connect your overlays.uno account when PRISM asks for it.',
        'Choose one of the scoreboard designs and add it as an overlay.',
        <>
          Tap <B>Controller</B> to change the teams and the score before or during the stream. You can also run it
          from a second phone by scanning the QR code or opening the shared link.
        </>,
      ]}
    />
    <P>
      Keep in mind that the free plan of PRISM limits how many overlays you can have on screen at once (two or
      three, depending on the version) and adds a PRISM watermark, ads and an outro. PRISM Plus removes them for
      $9.99 a month or $79.99 a year.
    </P>

    <H2>Option 2: a web widget</H2>
    <Steps
      items={[
        'Create a scoreboard on a scoreboard website and copy its overlay link.',
        <>
          In PRISM, add a <B>web widget</B> and paste the link.
        </>,
        'Update the score on that website, from the same phone or from someone else’s.',
      ]}
    />
    <P>
      It works with any site, but you are juggling two apps during the match, and if the website or the connection
      hiccups, the score on the stream freezes.
    </P>

    <H2>The simpler way for matches: Calypso</H2>
    <P>
      Calypso is an app for Android and iPhone made only for streaming matches. The scoreboard is part of the app, so
      there is no second account, widget or link to set up, and it knows the rules of your sport.
    </P>
    <Steps
      items={[
        <>
          Install Calypso and tell it <B>where you stream</B> (YouTube, Facebook, Twitch or any RTMP server). Paste
          your stream key once; with Pro, YouTube connects with one tap and no key.
        </>,
        <>
          Add your <B>teams</B> with their badges and players.
        </>,
        <>
          In <B>Overlay settings</B>, choose the <B>Sport</B>: football, futsal, basketball, handball, volleyball,
          tennis, padel, roller hockey or any other sport. The scoreboard changes to fit it.
        </>,
        <>
          Pick the teams and a <B>style</B>, then go live. You score from buttons on the camera screen, without
          leaving the stream. In tennis and padel, Calypso counts 15-30-40, deuce, games and tie-breaks for you.
        </>,
      ]}
    />
    <P>
      The free plan has no ads, only a small Calypso mark in a corner. Pro removes it, adds replays and one-tap
      YouTube, and costs 5,99 € a month or 49,99 € a year.
    </P>

    <H2>Which one to use</H2>
    <Bullets
      items={[
        <>
          <B>PRISM</B> if you stream to several platforms at once, or stream games and IRL as well as matches.
        </>,
        <>
          <B>Calypso</B> if you stream your club&rsquo;s matches from a phone and want the scoreboard, teams and
          replays in the same app.
        </>,
      ]}
    />
    <P>
      Full side-by-side: <A href={href('prism', 'en')}>Calypso vs PRISM Live Studio</A>.
    </P>
  </Guide>
);

const PrismScoreboardEs = () => (
  <Guide
    title="Cómo añadir un marcador en directo a PRISM Live Studio"
    intro={
      <>
        PRISM no tiene marcador propio. En la app del móvil se añade uno con <B>overlays.uno</B>, un servicio
        asociado, o con un widget web de otra web de marcadores. Aquí tienes cómo hacerlo, paso a paso, y una opción
        más sencilla si lo que retransmites es un partido.
      </>
    }
    campaign="guide-prism-scoreboard"
    footnote={`Los pasos y los precios de PRISM salen de la guía oficial de PRISM (guide.prismlive.com), consultada en ${CHECKED.es}. Los menús y los precios pueden cambiar. PRISM Live Studio es marca de NAVER Corp. y overlays.uno de su propietario; Calypso no está afiliada a ninguna de las dos.`}
  >
    <H2>Opción 1: overlays.uno dentro de PRISM</H2>
    <P>Necesitas PRISM 5.3.0 o posterior en Android (3.12.0 en iOS) y una cuenta de overlays.uno.</P>
    <Steps
      items={[
        <>
          Crea una cuenta en <B>overlays.uno</B>.
        </>,
        <>
          En PRISM, abre <B>My Studio</B>, ve a la lista de widgets y elige <B>Scoreboard via overlays.uno</B>.
        </>,
        'Conecta tu cuenta de overlays.uno cuando PRISM te la pida.',
        'Elige uno de los diseños de marcador y añádelo como overlay.',
        <>
          Toca <B>Controller</B> para cambiar los equipos y el marcador antes o durante la emisión. También puedes
          llevarlo desde un segundo móvil escaneando el código QR o abriendo el enlace compartido.
        </>,
      ]}
    />
    <P>
      Ten en cuenta que el plan gratuito de PRISM limita cuántos overlays puedes tener en pantalla a la vez (dos o
      tres, según la versión) y añade una marca de agua de PRISM, anuncios y un cierre. PRISM Plus lo quita por 9,99
      $ al mes o 79,99 $ al año.
    </P>

    <H2>Opción 2: un widget web</H2>
    <Steps
      items={[
        'Crea un marcador en una web de marcadores y copia su enlace de overlay.',
        <>
          En PRISM, añade un <B>widget web</B> y pega el enlace.
        </>,
        'Actualiza el marcador en esa web, desde el mismo móvil o desde el de otra persona.',
      ]}
    />
    <P>
      Funciona con cualquier web, pero durante el partido haces malabares con dos apps, y si la web o la conexión
      fallan, el marcador de la emisión se congela.
    </P>

    <H2>La forma más sencilla para partidos: Calypso</H2>
    <P>
      Calypso es una app para Android e iPhone hecha solo para retransmitir partidos. El marcador forma parte de la
      app, así que no hay segunda cuenta, widget ni enlace que configurar, y conoce las reglas de tu deporte.
    </P>
    <Steps
      items={[
        <>
          Instala Calypso e indícale <B>dónde emites</B> (YouTube, Facebook, Twitch o cualquier servidor RTMP). Pega
          tu clave de emisión una vez; con Pro, YouTube se conecta con un toque y sin clave.
        </>,
        <>
          Añade tus <B>equipos</B> con sus escudos y jugadores.
        </>,
        <>
          En <B>Ajustes de overlays</B>, elige el <B>Deporte</B>: fútbol, fútbol sala, baloncesto, balonmano,
          voleibol, tenis, pádel, hockey patines u otro cualquiera. El marcador se adapta.
        </>,
        <>
          Elige los equipos y un <B>estilo</B>, y sal en directo. Llevas el marcador con botones en la pantalla de
          cámara, sin salir de la emisión. En tenis y pádel, Calypso cuenta por ti el 15-30-40, las ventajas, los
          juegos y los tie-breaks.
        </>,
      ]}
    />
    <P>
      El plan gratuito no tiene anuncios, solo una pequeña marca de Calypso en una esquina. Pro la quita, añade
      repeticiones y YouTube con un toque, y cuesta 5,99 € al mes o 49,99 € al año.
    </P>

    <H2>Cuál usar</H2>
    <Bullets
      items={[
        <>
          <B>PRISM</B> si emites a varias plataformas a la vez, o retransmites juegos e IRL además de partidos.
        </>,
        <>
          <B>Calypso</B> si retransmites los partidos de tu club desde el móvil y quieres el marcador, los equipos y
          las repeticiones en la misma app.
        </>,
      ]}
    />
    <P>
      Comparativa completa: <A href={href('prism', 'es')}>Calypso vs PRISM Live Studio</A>.
    </P>
  </Guide>
);

const PrismScoreboard = () => (useLang() === 'es' ? <PrismScoreboardEs /> : <PrismScoreboardEn />);

export default PrismScoreboard;
