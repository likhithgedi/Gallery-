import './index.css'

const ThumbnailItem = props => {
  const {imageDetails, isActive, clickImageItem} = props
  const {id, thumbnailUrl, thumbnailAltText} = imageDetails
  imageDetails

  const onClickThumbImageItem = () => {
    clickImageItem(id)
  }
  const activeClassName = isActive ? 'active-thumb' : ''
  return (
    <>
      <li className="thumb-item">
        <button
          type="button"
          className="thumb-btn"
          onClick={onClickThumbImageItem}
        >
          <img
            src={thumbnailUrl}
            alt={thumbnailAltText}
            className={`thumbnail ${activeClassName}`}
          />
        </button>
      </li>
    </>
  )
}
export default ThumbnailItem
