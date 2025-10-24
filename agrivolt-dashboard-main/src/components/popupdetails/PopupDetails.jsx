import React from "react";
import "./popupDetails.css";

const PopupDetails = ({ details, onClose }) => {
  if (!details) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-container">
        <button className="popup-close" onClick={onClose}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          {details.icon && (
            <div className="p-3 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20">
              <details.icon className="w-6 h-6 text-green-400" />
            </div>
          )}
          <h2 className="popup-title">{details.title}</h2>
        </div>

        {/* Main Info */}
        <div className="bg-white/5 rounded-xl p-4 mb-6">
          <table className="popup-table">
            <tbody>
              {details.biogas && (
                <tr>
                  <td>
                    <strong>Biogas:</strong>
                  </td>
                  <td className="text-right text-green-400 font-semibold">{details.biogas}</td>
                </tr>
              )}
              {details.fertilizer && (
                <tr>
                  <td>
                    <strong>Fertilizer:</strong>
                  </td>
                  <td className="text-right text-blue-400 font-semibold">{details.fertilizer}</td>
                </tr>
              )}
              {details.value && (
                <tr>
                  <td>
                    <strong>Value:</strong>
                  </td>
                  <td className="text-right text-white font-semibold text-lg">{details.value}</td>
                </tr>
              )}
              <tr>
                <td>
                  <strong>Change:</strong>
                </td>
                <td
                  className={
                    details.positive
                      ? "text-right text-green-400 font-semibold"
                      : "text-right text-red-400 font-semibold"
                  }
                >
                  {details.change}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Details Section */}
        {details.details && (
          <div className="popup-section">
            <h3>Detailed Information</h3>
            <table className="popup-table">
              <tbody>
                {details.details.map((item, index) => (
                  <tr key={index}>
                    <td>
                      <strong>{item.label}:</strong>
                    </td>
                    <td className="text-right">{item.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Parameters Section */}
        {details.parameters && (
          <div className="popup-section">
            <h3>System Parameters</h3>
            <table className="popup-table">
              <tbody>
                {details.parameters.map((param, index) => (
                  <tr key={index}>
                    <td>
                      <strong>{param.label}:</strong>
                    </td>
                    <td className="text-right">{param.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Maintenance Info */}
        {details.maintenance && (
          <div className="popup-section">
            <h3>Maintenance Status</h3>
            <table className="popup-table">
              <tbody>
                <tr>
                  <td>
                    <strong>Last Check:</strong>
                  </td>
                  <td className="text-right">
                    {details.maintenance.lastCheck}
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Next Due:</strong>
                  </td>
                  <td className="text-right">{details.maintenance.nextDue}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Status:</strong>
                  </td>
                  <td className="text-right">{details.maintenance.status}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Quality Info */}
        {details.quality && (
          <div className="popup-section">
            <h3>Quality Metrics</h3>
            <table className="popup-table">
              <tbody>
                <tr>
                  <td>
                    <strong>Purity:</strong>
                  </td>
                  <td className="text-right">{details.quality.purity}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Moisture:</strong>
                  </td>
                  <td className="text-right">{details.quality.moisture}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Organic Content:</strong>
                  </td>
                  <td className="text-right">{details.quality.organic}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {details.composition && (
          <div className="popup-section">
            <h3>Contributing Factors</h3>
            <table className="popup-table">
              {details.composition.map((comp, index) => (
                <tr key={index}>
                  <td>
                    <strong>{comp.label}</strong>
                  </td>
                  <td className="text-right">{comp.value}</td>
                </tr>
              ))}
            </table>
          </div>
        )}

        {/* Fertilizer Composition */}
        {details.fertilizerComposition && (
          <div className="popup-section">
            <h3>Composition du Fertilisant</h3>
            <div className="space-y-2">
              {details.fertilizerComposition.map((nutrient, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-white/5 rounded-lg">
                  <span className="text-white font-medium">{nutrient.label}</span>
                  <div className="text-right">
                    <span className="text-green-400 font-semibold">{nutrient.value}</span>
                    <div className="text-xs text-green-200">{nutrient.quality}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Fertilizer Quality */}
        {details.fertilizerQuality && (
          <div className="popup-section">
            <h3>Qualité du Fertilisant</h3>
            <div className="bg-green-500/10 rounded-lg p-4 border border-green-400/30">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-200 font-semibold">{details.fertilizerQuality.overall}</span>
              </div>
              <p className="text-green-100 text-sm mb-3">{details.fertilizerQuality.description}</p>
              <div>
                <h4 className="text-green-200 font-medium text-sm mb-2">Avantages :</h4>
                <ul className="space-y-1">
                  {details.fertilizerQuality.benefits.map((benefit, index) => (
                    <li key={index} className="text-green-100 text-xs flex items-center gap-2">
                      <span className="w-1 h-1 bg-green-400 rounded-full"></span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Recommendations - Keeping as paragraph since it's usually a single text block */}
        {details.recommendations && (
          <div className="popup-section">
            <h3>Recommendations</h3>
            <p>{details.recommendations}</p>
          </div>
        )}

        {/* Market Value - Keeping as single line since it's usually one value */}
        {details.marketValue && (
          <div className="popup-section">
            <h3>Market Information</h3>
            <p>{details.marketValue}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PopupDetails;
