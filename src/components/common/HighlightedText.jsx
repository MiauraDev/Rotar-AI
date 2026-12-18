import styles from './HighlightedText.module.css';

const titleShapeClasses = {
  present: styles.titleShapePresent,
  about: styles.titleShapeAbout,
  advantage: styles.titleShapeAdvantage,
};

const renderLines = (text, keyPrefix) =>
  text.split('\n').flatMap((line, index, lines) => {
    const nodes = line ? [line] : [];

    if (index < lines.length - 1) {
      nodes.push(<br key={`${keyPrefix}-br-${index}`} />);
    }

    return nodes;
  });

const toNodes = (text, keyPrefix, hasTitleShape) => {
  const nodes = [];
  const pattern = /\[\[([\s\S]*?)\]\]/g;
  let cursor = 0;
  let match;
  let token = 0;

  while ((match = pattern.exec(text)) !== null) {
    const plain = text.slice(cursor, match.index);

    if (plain) {
      nodes.push(...renderLines(plain, `${keyPrefix}-text-${token}`));
      token += 1;
    }

    nodes.push(
      <span
        key={`${keyPrefix}-highlight-${token}`}
        className={[
          styles.highlight,
          match[1].includes('\n') ? styles.highlightMultiline : '',
          hasTitleShape ? styles.shapeHighlight : '',
        ].filter(Boolean).join(' ')}
      >
        {match[1]}
      </span>
    );

    token += 1;
    cursor = match.index + match[0].length;
  }

  const tail = text.slice(cursor);

  if (tail) {
    nodes.push(...renderLines(tail, `${keyPrefix}-text-tail`));
  }

  return nodes;
};

// eslint-disable-next-line react/prop-types
const HighlightedText = ({ text, shape }) => {
  const shapeClassName = titleShapeClasses[shape];
  const nodes = toNodes(text, 'highlighted-text', Boolean(shapeClassName));

  if (!shapeClassName) return <>{nodes}</>;

  return (
    <span className={`${styles.titleShape} ${shapeClassName}`}>
      {nodes}
    </span>
  );
};

export { HighlightedText };
